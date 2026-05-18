package com.oasis.staff

import android.app.ActivityManager
import android.content.Context
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class KioskModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "KioskModule"

    @ReactMethod
    fun lock() {
        val activity = currentActivity ?: return
        activity.runOnUiThread {
            try {
                activity.startLockTask()
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    @ReactMethod
    fun unlock() {
        val activity = currentActivity ?: return
        activity.runOnUiThread {
            try {
                activity.stopLockTask()
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    @ReactMethod
    fun isLocked(promise: com.facebook.react.bridge.Promise) {
        val activity = currentActivity
        if (activity == null) {
            promise.resolve(false)
            return
        }
        val am = activity.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        val locked = am.lockTaskModeState != ActivityManager.LOCK_TASK_MODE_NONE
        promise.resolve(locked)
    }
}
