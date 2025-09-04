import { router } from "expo-router";
import { useEffect, useState } from "react";
import { View, StyleSheet, Text, Button } from "react-native";
import { Movie } from "../types/movie";
import { getMovieList } from "../services/movies";
import { MovieItem, MovieItemSkeleton } from "../components/movie-item";

export default function Screen() {
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  const getMovies = async () => {
    setLoading(true);
    const movieList = await getMovieList();
    setMovies(movieList);
    setLoading(false);
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Filmes</Text>

      {/* {loading && <Text>Carregando...</Text>} */}
      {loading && (
        <>
          <MovieItemSkeleton />
          <MovieItemSkeleton />
          <MovieItemSkeleton />
        </>
      )}
      {!loading && movies.length === 0 && <Text>Não há filmes na lista</Text>}

      {/* <Text>Quantidade de filmes: {movies.length}</Text> */}
      {!loading &&
        movies.length > 0 &&
        movies.map((movie) => <MovieItem key={movie.id} movie={movie} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  h1: {
    fontSize: 30,
    margin: 20,
    textAlign: "center",
  },
});
