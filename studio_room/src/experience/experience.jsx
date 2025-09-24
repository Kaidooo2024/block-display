import React from 'react'
import Scene from './scene'
import { Canvas } from '@react-three/fiber'

import { OrbitControls } from '@react-three/drei'

const Experience = () => {
  return (
    <>
        <Canvas 
          camera={{ 
            position: [10, 10, 10], 
            fov: 75 
          }}
          style={{ width: '100vw', height: '100vh' }}
          gl={{ 
            toneMapping: 0, // ACESFilmicToneMapping
            toneMappingExposure: 2.5, // 大幅提高曝光度
            antialias: true,
            shadowMap: true, // 启用阴影映射
            shadowMapType: 1, // PCFSoftShadowMap
            powerPreference: "high-performance" // 高性能模式
          }}
          shadows // 启用阴影
        >
            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
            />
            <Scene />
        </Canvas>
    </>
    )
  
}

export default Experience