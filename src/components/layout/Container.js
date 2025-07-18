export default function Container({ children, className }) {
    return (
        <div className="w-11/12 max-w-5xl mx-auto">
            <div className={className}>
                {children}
            </div>
        </div>
    );
}