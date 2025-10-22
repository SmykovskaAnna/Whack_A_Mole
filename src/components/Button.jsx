import React from 'react'
import styles from './Button.module.css'

export default function Button({ children, onClick, className = '', ...props }){
return (
<button className={`${styles.btn} ${className}`} onClick={onClick} {...props}>
{children}
</button>
)
}