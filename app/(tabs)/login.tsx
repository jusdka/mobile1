import {
  StyleSheet, 
  View, 
  Text, 
  TextInput,
  TouchableOpacity
} from "react-native";

export default function LoginScreen(){
  return(
    <View style={styles.container}>
       <Text style={styles.title}>Tela de Login</Text>
       <TextInput style={styles.input}

       />
       <TextInput style={styles.input}
       
       />
       <TouchableOpacity style={styles.button}>
          <Text style={styles.title}>Login</Text>
       </TouchableOpacity>
    </View>
 
 );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#AEDEFC',
    alignItems:'center',
    justifyContent:'center',
    padding:30,

  },

  title:{
    marginTop:10,
    fontSize:24,
    marginBottom:20,
    color:'#1581BF'
  },

  input:{
    width:'100%',
    height:40,
    backgroundColor:'#F9F8F6',
    padding:10,
    borderRadius:10,
    marginBottom:20,
  },

  button:{
    paddingHorizontal:10,
    backgroundColor: '#8FABD4',
    width:'100%',
    height:40,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:10,
  }
});