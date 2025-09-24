import React, { Suspense } from 'react'
import Massing1 from './models/Massing1'

const Scene = () => {
  return (
    <>
      {/* 强环境光 - 消除所有阴暗面 */}
      <ambientLight intensity={2.0} />
      
      {/* 主方向光 - 从多个角度照明 */}
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={3.0}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* 补充方向光 - 从相反方向照明 */}
      <directionalLight 
        position={[-10, 5, 10]} 
        intensity={2.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* 第三个方向光 - 从侧面照明 */}
      <directionalLight 
        position={[0, 15, -10]} 
        intensity={2.0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* 第四个方向光 - 从底部照明 */}
      <directionalLight 
        position={[0, -5, 0]} 
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* 多个点光源 - 全方位照明 */}
      <pointLight 
        position={[-15, 15, -15]} 
        intensity={2.0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      <pointLight 
        position={[15, 15, 15]} 
        intensity={2.0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      <pointLight 
        position={[-15, 5, 15]} 
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      <pointLight 
        position={[15, 5, -15]} 
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* 中心点光源 - 提供核心照明 */}
      <pointLight 
        position={[0, 10, 0]} 
        intensity={2.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* 强半球光 - 提供全局环境照明 */}
      <hemisphereLight 
        skyColor="#B0E0E6" 
        groundColor="#F5F5DC" 
        intensity={1.5} 
      />
      
      {/* 额外的环境光 - 确保没有死角 */}
      <ambientLight intensity={1.0} />
      
      <Suspense fallback={null}>
        <Massing1 />
      </Suspense>
    </>
  )
}

export default Scene