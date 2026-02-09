type Usertypes = {
    id : number;
    name : string;
    email : string;
};
type AdminTypes = Usertypes & {
    role : string;
    lastlogin: Date;   
};

export {type Usertypes, type AdminTypes};
