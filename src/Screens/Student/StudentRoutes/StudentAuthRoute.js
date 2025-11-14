// Student Auth Route

import studentNavigationStrings from "../Constants/studentNavigationStrings";
import { Signup1 } from "../StudentScreens";

export default function (Stack) {
   return (
   <>
    <Stack.Screen
        name={studentNavigationStrings.SIGNUP1}
        component={Signup1}
        options={{headerShown: false}}
      />
   </>
   )
}