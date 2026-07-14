import React from 'react';
import { FileText, CreditCard, Users } from 'lucide-react';
import { motion } from 'motion/react';

const actions = [
  {
    id: 'check_results',
    title: 'Student Results',
    description: 'Check term results and report cards.',
    icon: <FileText className="w-8 h-8 text-white" />,
    color: 'bg-indigo-500',
    delay: 0.1
  },
  {
    id: 'fees',
    title: 'Fee Management',
    description: 'Pay fees, view receipts, and manage dues easily.',
    icon: <CreditCard className="w-8 h-8 text-white" />,
    color: 'bg-orange-500',
    delay: 0.2
  },
  {
    id: 'parent',
    title: 'Parent Login',
    description: 'Access the dedicated parent portal dashboard.',
    icon: <Users className="w-8 h-8 text-white" />,
    color: 'bg-purple-500',
    delay: 0.3
  }
];

export function QuickAccess({ onActionClick }: { onActionClick: (id: string) => void }) {
  return (
    <section className="py-16 bg-gray-50 dark:bg-[#0b1329] -mt-16 relative z-30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-kvn-primary dark:text-kvn-secondary mb-3">Quick Access Portals</h2>
          <p className="text-gray-600 dark:text-slate-350 max-w-2xl mx-auto">Explore our integrated platform designed to keep students, parents, and administration connected.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {actions.map((action, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: action.delay }}
              key={index}
            >
              <button 
                onClick={() => onActionClick(action.id)} 
                className="block group h-full w-full text-left"
              >
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-6 h-full border border-gray-100 dark:border-slate-800 hover:shadow-xl hover:border-kvn-secondary/30 dark:hover:border-kvn-secondary/30 transition-all duration-300">
                  <div className="flex items-start gap-5">
                    <div className={`p-4 rounded-xl ${action.color} shadow-lg group-hover:scale-110 transition-transform`}>
                      {action.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2 group-hover:text-kvn-primary dark:group-hover:text-kvn-secondary transition-colors flex items-center">
                        {action.title}
                        {action.id !== 'check_results' && action.id !== 'parent' && <span className="ml-2 bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500 text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold">Admin</span>}
                      </h3>
                      <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
