import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useVelocity } from 'framer-motion';

export default function CSCrosshair() {
  const [isClicked, setIsClicked] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const xVelocity = useVelocity(mouseX);
  const yVelocity = useVelocity(mouseY);
  const [spread, setSpread] = useState(0);

  const smoothX = useSpring(mouseX, { stiffness: 1000, damping: 50 });
  const smoothY = useSpring(mouseY, { stiffness: 1000, damping: 50 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      const speed = Math.abs(xVelocity.get()) + Math.abs(yVelocity.get());
      setSpread(Math.min(speed / 150, 20)); 
    };

    const handleDown = () => setIsClicked(true);
    const handleUp = () => setIsClicked(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [xVelocity, yVelocity]);


  const color = "#00FF00"; 
  const thickness = 2;
  const length = 12;
  const gap = 4 + spread + (isClicked ? 10 : 0); 

  return (
    <>
      <style>{`body, a, button { cursor: none !important; }`}</style>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: smoothX, y: smoothY, translateX: '-50%', translateY: '-50%' }}
      >
        <div className="relative w-20 h-20 flex items-center justify-center">
          
          <motion.div 
            animate={{ y: -gap - length/2 }}
            className="absolute w-[2px] bg-[#c9cdff] shadow-[0_0_2px_black]"
            style={{ height: length, width: thickness }}
          />
          
          <motion.div 
            animate={{ y: gap + length/2 }}
            className="absolute w-[2px] bg-[#c9cdff] shadow-[0_0_2px_black]"
            style={{ height: length, width: thickness }}
          />
          
          <motion.div 
            animate={{ x: -gap - length/2 }}
            className="absolute h-[2px] bg-[#c9cdff] shadow-[0_0_2px_black]"
            style={{ width: length, height: thickness }}
          />
          
          <motion.div 
            animate={{ x: gap + length/2 }}
            className="absolute h-[2px] bg-[#c9cdff] shadow-[0_0_2px_black]"
            style={{ width: length, height: thickness }}
          />

          <div className="absolute w-1 h-1 bg-[#6670ff] rounded-sm shadow-[0_0_1px_black]" />
          
        </div>
      </motion.div>
    </>
  );
}