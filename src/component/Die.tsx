export default function Die(props: any) {
    const styles = {
        backgroundColor: props.isHeld ? "#59e391" : "white"
    };
    return (
        <button
            aria-label={
                `die with value ${props.value}, ${props.isHeld ? "held" : "not held"}`
            }
            aria-pressed={props.isHeld}
            style={styles}
            onClick={props.hold}
        >
            {props.value}
        </button>
    );
}