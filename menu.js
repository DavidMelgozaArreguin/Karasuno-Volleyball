import React, { Component }  from 'react';
import { View, Text } from 'react-native'; 
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MARZOVENTANA1 from './23marzoventana1';
import MARZOVENTANA2 from './23marzoventana2';
import MARZOVENTANA3 from './23marzoventana3';
import MARZOINICIO from './23marzoInicio';

export default class menu extends Component{
  constructor(props){
    super(props);
    this.state = {   
    };
  }

  render(){
    const Stack = createNativeStackNavigator();
    return(
      <NavigationContainer>
          <Stack.Navigator>
              <Stack.Screen name="LOGIN - VOLLEY" component={MARZOVENTANA1} />
              <Stack.Screen name="REGISTRO - VOLLEY" component={MARZOVENTANA2} />
              <Stack.Screen name="VOLLEY" component={MARZOINICIO} />
          </Stack.Navigator>
      </NavigationContainer>

    );
  }
}







     
  
  
    
  
    
    
 
      

