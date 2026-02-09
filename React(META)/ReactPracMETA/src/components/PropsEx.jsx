function PropsEx(props){
    const style = {
        display : "flex",
        flexDirection : "column",
        gap : "10px",
        padding : "10px",
        margin : "10px",
        backgroundColor : "lightblue",
        border : "1px solid black",
        fontStyle : "italic",
        width : "200px",
        height : "20px",
        justifyContent : "center",
        alignItems : "center",
    };
    return(
        <div style = {style}>Name:{props.name}, Age:{props.age}</div>
    )
}
export default PropsEx