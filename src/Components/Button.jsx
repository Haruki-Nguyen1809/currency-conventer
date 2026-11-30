export default function Button({className, mode, children, ...props}) {
    let cssStyle = `button ${mode}-btn`;
    if (className) {
        cssStyle += ' ' + className;
    }
    return (
        <>
            <button className={cssStyle} {...props}>{children}</button>
        </>
    );
}