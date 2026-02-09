import { useState } from "react"
import "./Comment.css";
import CommentsForm from "./CommentsForm";

export default function Comment(){
    let [comments, setComments] = useState([{
            username:"@dd",
            remarks:"great",
            rating:4
        }]);


    let addNewComment = (comment) =>{
        setComments((currComments) =>[...currComments, comment]);
        console.log("added new comments");
    };
    return(
        <>
        <div>
            <h3>All Comments</h3>
            {comments.map((comment, idx) => (
                   <div className="comment" key={ idx }>
                   <span>{comment.remarks}</span>
                   <br />
                   <span>Rating: {comment.rating}</span>
                   &nbsp;
                   <p>-{comment.username}</p>
               </div>
            ))}
         
        </div>
        <hr />
        <CommentsForm addNewComment={addNewComment} />
        </>
    );
}