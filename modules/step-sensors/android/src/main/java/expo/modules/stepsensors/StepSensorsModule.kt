package expo.modules.stepsensors

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.os.Build
import androidx.core.content.ContextCompat
import expo.modules.interfaces.permissions.Permissions
import expo.modules.kotlin.Promise
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class StepSensorsModule : Module(), SensorEventListener {
  private var sensorManager: SensorManager? = null
  private var stepCounterSensor: Sensor? = null
  private var isListening: Boolean = false

  override fun definition() = ModuleDefinition {
    Name("StepSensors")

    Events("onStepCountChanged")

    Function("isStepCounterAvailable") {
      val sensor = resolveStepCounterSensor()
      return@Function sensor != null
    }

    Function("getPermissionStatus") {
      return@Function currentPermissionStatus()
    }

    AsyncFunction("requestPermission") { promise: Promise ->
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
        promise.resolve(mapOf("status" to "granted", "canAskAgain" to true))
        return@AsyncFunction
      }

      val permissionsManager = appContext.permissions
      if (permissionsManager == null) {
        promise.reject("ERR_PERMISSIONS_UNAVAILABLE", "Expo permissions manager unavailable.", null)
        return@AsyncFunction
      }

      Permissions.askForPermissionsWithPermissionsManager(
        permissionsManager,
        promise,
        Manifest.permission.ACTIVITY_RECOGNITION
      )
    }

    Function("startListening") {
      if (currentPermissionStatus() != "granted") {
        return@Function mapOf(
          "started" to false,
          "errorCode" to "PERMISSION_DENIED",
          "message" to "Activity recognition permission has not been granted."
        )
      }

      val manager = resolveSensorManager()
      val sensor = resolveStepCounterSensor()
      if (manager == null || sensor == null) {
        return@Function mapOf(
          "started" to false,
          "errorCode" to "SENSOR_UNAVAILABLE",
          "message" to "Step sensor unavailable on this device."
        )
      }

      if (!isListening) {
        val registered = manager.registerListener(this@StepSensorsModule, sensor, SensorManager.SENSOR_DELAY_UI)
        isListening = registered
        if (!registered) {
          return@Function mapOf(
            "started" to false,
            "errorCode" to "REGISTER_FAILED",
            "message" to "Could not register TYPE_STEP_COUNTER listener."
          )
        }
      }

      return@Function mapOf(
        "started" to true,
        "errorCode" to null,
        "message" to null
      )
    }

    Function("stopListening") {
      unregisterStepListener()
      return@Function true
    }

    OnDestroy {
      unregisterStepListener()
    }
  }

  override fun onSensorChanged(event: SensorEvent?) {
    if (event == null || event.sensor.type != Sensor.TYPE_STEP_COUNTER) return
    val cumulativeSteps = event.values.firstOrNull()?.toDouble() ?: return
    sendEvent(
      "onStepCountChanged",
      mapOf(
        "cumulativeSteps" to cumulativeSteps,
        "timestampMs" to System.currentTimeMillis().toDouble(),
        "sensorAvailable" to true,
        "permissionStatus" to currentPermissionStatus(),
        "status" to "listening"
      )
    )
  }

  override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {
    // No-op for prototype; accuracy changes are not fabricated into step counts.
  }

  private fun resolveSensorManager(): SensorManager? {
    if (sensorManager == null) {
      val context = appContext.reactContext ?: return null
      sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as? SensorManager
    }
    return sensorManager
  }

  private fun resolveStepCounterSensor(): Sensor? {
    if (stepCounterSensor == null) {
      stepCounterSensor = resolveSensorManager()?.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)
    }
    return stepCounterSensor
  }

  private fun currentPermissionStatus(): String {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
      return "granted"
    }
    val context = appContext.reactContext ?: return "undetermined"
    val granted = ContextCompat.checkSelfPermission(
      context,
      Manifest.permission.ACTIVITY_RECOGNITION
    ) == PackageManager.PERMISSION_GRANTED
    return if (granted) "granted" else "denied"
  }

  private fun unregisterStepListener() {
    if (isListening) {
      sensorManager?.unregisterListener(this)
      isListening = false
    }
  }
}
