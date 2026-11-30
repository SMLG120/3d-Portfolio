import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const SectionWrapper = (Component, idName) =>
    function HOC() {
        return (
            <motion.section
                variants={staggerContainer()}
                initial='hidden'
                whileInView='show'
                // "some" = any pixel on screen. A fraction like 0.25 can never be
                // reached by a section taller than 4x the viewport (Projects on
                // a laptop, most sections on a phone), leaving it invisible.
                viewport={{ once: true, amount: "some" }}
                className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
            >
                <span className='hash-span' id={idName}>
                    &nbsp;
                </span>

                <Component />
            </motion.section>
        );
    };

export default SectionWrapper;