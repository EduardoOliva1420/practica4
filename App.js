import {useState, useEffect} from 'react';
import { StyleSheet, TouchableOpacity,Text,View,Alert } from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import * as Location from 'expo-location';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

export default function App() {
  
  const [location, setLocation] = useState(null);
  const [Loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getLocation();
  }, [])

  async function getLocation() {
    try{
      setLoading(true);
      setError(null);
      let {status} = await Location.requestForegroundPermissionsAsync();
      if(status !== "granted"){
        setError("Permiso Negado");
        setLoading(false);
        return;
      }
      let lastKnow = await Location.getLastKnownPositionAsync({});
      if(lastKnow){
        setLocation(lastKnow.coords);
        setLoading(false);
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        maximumAge: 10000
        })
        setLocation(currentLocation.coords);
        setLoading(false);
        console.log(error);
    } catch(error){
      console.log("Error:", error);
      setError("Error obteniendo la ubicación");
      setLoading(false);
      }
  }

  if(Loading){
    return(
      <View style={styles.centerContainer}>
        <Text style={styles.loadingText}>📍Obteniendo ubicación...</Text>
      </View>
    );
  }

  if(error || !location){
    return(
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>❌ {error || "Ubicación no disponible"}</Text>
        <TouchableOpacity style={styles.button} onPress={getLocation}>
          <Text style={styles.buttonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }


  return (
    <View style = {styles.container}>
      <MapView 
        style={styles.map}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
            showsUserLocation={true}
            showsMyLocationButton={true}
        >
        <Marker
        coordinate={{
          latitude: location.latitude,
          longitude: location.longitude,
        }}
        title="Mi Ubicación"
        description={`Lat: ${location.latitude.toFixed(6)}, Lon: ${location.longitude.toFixed(6)}`}
        pinColor='red'
        >
        </Marker>

      </MapView>
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}> Tu Ubicación</Text>
          <Text style={styles.infoText}>
            Latitud: {location.latitude.toFixed(6)}{"\n"}
          </Text>
          <Text style={styles.infoText}>
            Longitud: {location.longitude.toFixed(6)}
          </Text>
        </View>

        <TouchableOpacity style={styles.refreshButton} onPress={getLocation}>
          <Text style={styles.buttonText}>Actualizar Ubicación🔄️</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: { 
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#db8282ff',
  },
  map: {
    flex: 1,
  },
  loadingText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  errorText: {
    fontSize:16,
    color: 'red',
    marginBottom: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  infoContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
  },
  infoTitle:{
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 2,
    color: '#333',
  },
  infoText:{
    fontSize: 14,
    color: '#555',
    marginVertical: 2,
  },
  refreshButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
});
