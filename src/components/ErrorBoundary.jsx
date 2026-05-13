import React from "react";

class ErrorBoundary extends React.Component{

    constructor(){
        super();

        this.state = {
            hasError : false,
            error: null
        }
    }
    //this method call auto by r eact lifecycle whennever any child comp crashes
    static getDerivedStateFromError(error){
        return {
            hasError : true,
            error:error,

        }
    }
    //called  after  error occured, to log the errors, debugging,analytics
    componentDidCatch(error,info){
        console.error("Error is",error.message);
        console.error("Component  stack",info.componentStack);

    }
    render(){
        if(this.state.hasError){
            const FallbackComp = this.props.fallback;
            return(
                <FallbackComp error={this.state.error} />
            )
        }
        return  this.props.children;
    }

}
export  default ErrorBoundary


