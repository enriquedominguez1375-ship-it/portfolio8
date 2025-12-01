import * as THREE from 'three';
import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';

// --- 1. COMPONENTE HIJO: UN SOLO CUBO CON SU LUZ ---
function RotatingCube({ position, uniqueKey }) {
    const meshRef = useRef<THREE.Mesh>(null!);
    const cubeSize = 1;

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.5;
            meshRef.current.rotation.y += delta * 0.5;
        }
    });

    return (
        <group position={[position[0], position[1], 0]} key={uniqueKey}>
            <mesh ref={meshRef}>
                <boxGeometry args={[cubeSize, cubeSize, cubeSize]} />
                <meshPhysicalMaterial
                    color={0x00aaff}
                    transparent={true}
                    opacity={0.2}
                    transmission={1.0}
                    roughness={0.05}
                    metalness={0.0}
                    ior={1.5}
                    thickness={1.5}
                />
            </mesh>

            <pointLight
                color={0x00d9ff}
                intensity={50}
                distance={4}
                decay={0.5}
                position={[0, 0, 0]}
            />
        </group>
    );
}


// --- 2. COMPONENTE PRINCIPAL: LA ESCENA DE FONDO CON REJILLA ---
export default function BackgroundScene() {
    const { size, viewport } = useThree();

    const cubeSize = 1;
    const spacing = 0.5;
    const totalCubeSize = cubeSize + spacing;
    const depth = 0;

    const cubeGrid = useMemo(() => {

        const visibleWorldWidth = viewport.width;
        const visibleWorldHeight = viewport.height;

        const numberOfCubesX = Math.ceil(visibleWorldWidth / totalCubeSize) + 2;
        const numberOfCubesY = Math.ceil(visibleWorldHeight / totalCubeSize) + 2;

        const startX = -((numberOfCubesX * totalCubeSize) / 2) + totalCubeSize / 2;
        const startY = -((numberOfCubesY * totalCubeSize) / 2) + totalCubeSize / 2;

        const cubesArray = [];
        let keyCounter = 0;

        // BUCLE DOBLE: APLICACIÓN DEL PATRÓN DE TABLERO DE AJEDREZ
        for (let j = 0; j < numberOfCubesY; j++) { // Itera sobre las Filas (Y)
            for (let i = 0; i < numberOfCubesX; i++) { // Itera sobre las Columnas (X)

                // 💥 CAMBIO CLAVE: Condición para patrón de tablero de ajedrez.
                // Aquí usamos (i + j) % 2 === 0 para que los cubos aparezcan en diagonal.
                // Si quieres que aparezcan solo en intersecciones (par, par) o (impar, impar):
                // if ((i % 2 === 0 && j % 2 === 0) || (i % 2 !== 0 && j % 2 !== 0)) {
                // O si quieres que solo aparezcan en (par, par) (como tu código original):
                if (i % 2 === 0 && j % 2 === 0) {

                    const x = startX + i * totalCubeSize;
                    const y = startY + j * totalCubeSize;

                    cubesArray.push(
                        <RotatingCube
                            key={keyCounter++}
                            position={[x, y, depth]}
                        />
                    );
                }
            }
        }

        return cubesArray;

    }, [size, viewport]);

    return (
        <>
            <Environment preset="night" background={false} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 10, 5]} intensity={0.5} />

            {cubeGrid}
        </>
    );
}