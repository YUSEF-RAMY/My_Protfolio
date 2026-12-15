import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className }: CardProps) => {
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.25, ease: 'easeOut' } }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={cn(
        "bg-[#111] rounded-2xl p-8",
        "border border-gray-800 hover:border-[#3a5a40]/40",
        "shadow-xl hover:shadow-[#5c4033]/10 transition-[border-color,box-shadow,background-color] duration-300",
        "relative overflow-hidden group",
        className
      )}
    >
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#3a5a40] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {children}
      </div>

      <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-[#5c4033]/5 rounded-full blur-3xl group-hover:bg-[#3a5a40]/10 transition-colors duration-700" />
    </motion.div>
  );
};

export default Card;