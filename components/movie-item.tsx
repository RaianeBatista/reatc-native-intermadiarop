import { StyleSheet, Text, View } from "react-native";
import { Movie } from "../types/movie";

type Props = {
  movie: Movie;
};

export const MovieItem = ({ movie }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.h2}>{movie.title}</Text>
      <Text style={styles.launchDate}>
        Data de lançamento: {movie.releaseYear}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d2c5c5ff",
    padding: 20,
    margin: 10,
    borderRadius: 10,
  },
  h2: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
  },
  launchDate: {
    marginTop: 10,
    textAlign: "center",
  },
   skeletonH2: {
    backgroundColor: "#beb9b9ff",
    height: 30,
    borderRadius: 10,
    marginBottom:10
  },
  skeletonLaunchDate: {
    backgroundColor: "#beb9b9ff",
    height: 15,
    borderRadius: 10,
  },
});


export const MovieItemSkeleton = () => {
  return (
    <View style={styles.container}>
      <View style={styles.skeletonH2}></View>
      <View style={styles.skeletonLaunchDate}></View>
    </View>
  );
};



