
// 1️⃣ Initial state object with multiple properties
const initialState ={
    count: 0,
    message: "",
    isLoading: false
};

// 2️⃣ Reducer function to handle different actions
const countReducer = (state, action) =>{
    switch(action.type) {
        case 'increment' :
            // Update only 'count', keep others unchanged
            return {...state, count : state.count + 1};
        case 'decrement' :
            return {...state, count: state.count - 1};
        case 'incByVal' :
            return {...state, count: state.count + action.payload};
        case 'decByVal' :
            return {...state, count: state.count - action.payload};
        case 'message' :
            // Update 'message' from action payload
            return {...state, message: action.payload};
        case 'toggleLoading' :
            // Toggle the boolean value of isLoading
            return {...state, isLoading: !state.isLoading};
        default:
            throw new Error('Unknown Action type');
    }
}

export {initialState, countReducer};