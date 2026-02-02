import styles from './SpecsBoxes.module.css'

const SpecsBoxes = ({Dkey,Dvalue}) => {
  return (
    <>
      <div className={styles.box}>
        <div id={styles.keys}>
            <p>{Dkey}</p>
        </div>
        <div id={styles.values}>
            <p>{Dvalue}</p>
        </div>
      </div>
    </>
  )
}

export default SpecsBoxes;
