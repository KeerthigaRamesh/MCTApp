package com.proz.mctapp
import com.facebook.react.ReactActivity
 import android.os.Bundle;
import android.os.Handler
import android.os.Looper

class MainActivity : ReactActivity() {

  override fun onCreate(savedInstanceState: Bundle?) {
    setTheme(R.style.SplashTheme);
     super.onCreate(null)
  } 
  override fun getMainComponentName(): String = "mct_mobile_app"
   
}
