import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  PanResponder,
} from "react-native";

const GRID_SIZE = 20; // 🔹 Tablero un poco más grande
const CELL_SIZE = 20;
const INITIAL_SNAKE = [[0, 0]];
const INITIAL_DIR = [1, 0];

const COLORS = ["lime", "blue", "purple", "orange", "pink", "cyan", "yellow", "magenta"];

const GameBoard = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [dir, setDir] = useState(INITIAL_DIR);
  const [food, setFood] = useState(generateFood());
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [snakeColor, setSnakeColor] = useState("lime");

  const lastDir = useRef(INITIAL_DIR); // evita giros instantáneos inválidos

  function generateFood() {
    return [
      Math.floor(Math.random() * (GRID_SIZE - 1)), // ✅ ya no se sale
      Math.floor(Math.random() * (GRID_SIZE - 1)),
    ];
  }

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir(INITIAL_DIR);
    lastDir.current = INITIAL_DIR;
    setFood(generateFood());
    setGameOver(false);
    setPaused(false);
    setScore(0);
    setSnakeColor("lime");
  };

  useEffect(() => {
    if (paused || gameOver) return;

    // 🔹 Calcular velocidad dinámica según el puntaje
    const speed = Math.max(60, 200 - score * 20); 
    // 200ms al inicio, cada punto reduce 20ms, mínimo 60ms

    const interval = setInterval(() => {
      setSnake((prev) => {
        const newHead = [prev[0][0] + dir[0], prev[0][1] + dir[1]];

        // 🚫 choque contra pared
        if (
          newHead[0] < 0 ||
          newHead[1] < 0 ||
          newHead[0] >= GRID_SIZE ||
          newHead[1] >= GRID_SIZE
        ) {
          setGameOver(true);
          return prev;
        }

        // 🚫 choque contra sí misma
        for (let segment of prev) {
          if (segment[0] === newHead[0] && segment[1] === newHead[1]) {
            setGameOver(true);
            return prev;
          }
        }

        let newSnake = [newHead, ...prev];

        // ✅ comer comida
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setFood(generateFood());
          setScore((s) => s + 1);

          // 🎨 cambiar color de toda la serpiente
          const newColor = COLORS[Math.floor(Math.random() * COLORS.length)];
          setSnakeColor(newColor);
        } else {
          newSnake.pop();
        }

        lastDir.current = dir;
        return newSnake;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [dir, paused, gameOver, food, score]); // 🔹 agregamos score como dependencia

  // ✅ teclado solo en web
  useEffect(() => {
    if (Platform.OS !== "web") return;

    const handleKey = (e) => {
      if (gameOver) return;

      switch (e.key) {
        case "ArrowUp":
          if (lastDir.current[1] !== 1) {
            setDir([0, -1]);
            lastDir.current = [0, -1]; // ✅ actualización inmediata
          }
          break;
        case "ArrowDown":
          if (lastDir.current[1] !== -1) {
            setDir([0, 1]);
            lastDir.current = [0, 1]; // ✅ actualización inmediata
          }
          break;
        case "ArrowLeft":
          if (lastDir.current[0] !== 1) {
            setDir([-1, 0]);
            lastDir.current = [-1, 0]; // ✅ actualización inmediata
          }
          break;
        case "ArrowRight":
          if (lastDir.current[0] !== -1) {
            setDir([1, 0]);
            lastDir.current = [1, 0]; // ✅ actualización inmediata
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameOver]);

  // ✅ gestos táctiles (solo en móvil)
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return (
          Math.abs(gestureState.dx) > 20 || Math.abs(gestureState.dy) > 20
        );
      },
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) > Math.abs(gesture.dy)) {
          // swipe horizontal
          if (gesture.dx > 0 && lastDir.current[0] !== -1) {
            setDir([1, 0]);
            lastDir.current = [1, 0]; // ✅ actualización inmediata
          } else if (gesture.dx < 0 && lastDir.current[0] !== 1) {
            setDir([-1, 0]);
            lastDir.current = [-1, 0]; // ✅ actualización inmediata
          }
        } else {
          // swipe vertical
          if (gesture.dy > 0 && lastDir.current[1] !== -1) {
            setDir([0, 1]);
            lastDir.current = [0, 1]; // ✅ actualización inmediata
          } else if (gesture.dy < 0 && lastDir.current[1] !== 1) {
            setDir([0, -1]);
            lastDir.current = [0, -1]; // ✅ actualización inmediata
          }
        }
      },
    })
  ).current;

  return (
    <View
      {...panResponder.panHandlers}
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F4F4F4",
      }}
    >
      {/* 🟩 Tablero con cuadricula */}
      <View
        style={{
          width: GRID_SIZE * CELL_SIZE,
          height: GRID_SIZE * CELL_SIZE,
          backgroundColor: "#FFF",
          borderWidth: 2,
          borderColor: "#333",
          position: "relative",
          boxSizing: "content-box",
        }}
      >
        {/* 📏 Dibujar cuadrícula */}
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <View
            key={`v-${i}`}
            style={{
              position: "absolute",
              left: i * CELL_SIZE,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: "#ddd",
            }}
          />
        ))}
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={{
              position: "absolute",
              top: i * CELL_SIZE,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: "#ddd",
            }}
          />
        ))}

        {/* 🐍 Serpiente con color dinámico */}
        {snake.map((segment, i) => (
          <View
            key={i}
            style={{
              width: CELL_SIZE,
              height: CELL_SIZE,
              backgroundColor: snakeColor,
              position: "absolute",
              left: segment[0] * CELL_SIZE,
              top: segment[1] * CELL_SIZE,
              borderWidth: 1,
              borderColor: "black",
            }}
          />
        ))}

        {/* 🍎 Comida */}
        <View
          style={{
            width: CELL_SIZE,
            height: CELL_SIZE,
            backgroundColor: "red",
            position: "absolute",
            left: food[0] * CELL_SIZE,
            top: food[1] * CELL_SIZE,
            borderWidth: 1,
            borderColor: "black",
          }}
        />
      </View>

      {/* 📊 Puntaje */}
      <Text style={{ fontSize: 18, marginTop: 10 }}>Puntaje: {score}</Text>

      {/* ⏯ Botón de pausa */}
      {!gameOver && (
        <TouchableOpacity
          onPress={() => setPaused((p) => !p)}
          style={{
            marginVertical: 10,
            padding: 10,
            backgroundColor: paused ? "orange" : "blue",
            borderRadius: 5,
          }}
        >
          <Text style={{ color: "#FFF" }}>{paused ? "Reanudar" : "Pausa"}</Text>
        </TouchableOpacity>
      )}

      {/* ☠️ Pantalla de Game Over */}
      {gameOver && (
        <View style={{ alignItems: "center", marginTop: 20 }}>
          <Text style={{ fontSize: 24, color: "red", fontWeight: "bold" }}>
            GAME OVER
          </Text>
          <Text style={{ fontSize: 18 }}>Puntaje final: {score}</Text>
          <TouchableOpacity
            onPress={resetGame}
            style={{
              marginTop: 10,
              padding: 10,
              backgroundColor: "green",
              borderRadius: 5,
            }}
          >
            <Text style={{ color: "#FFF" }}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default GameBoard;
