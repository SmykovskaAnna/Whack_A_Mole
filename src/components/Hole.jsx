import React from 'react'
import styles from './Hole.module.css'
import Mole from './Mole'

// Placeholder hole: shows an empty hole and a mole placeholder inside
export default function Hole({ index }){
return (
<div className={styles.hole} role="button" aria-label={`hole-${index}`}>
{/* Mole is a placeholder; in real game it would appear/disappear */}
<Mole />
</div>
)
}