 
import { useState } from "react"; 
import { Answer, ArrowButton, Question, QuestionWrapper} from "./style/FAQ_Style"; 
import { Flex } from "./style/Flex_styled";
import { Typography } from "./style/Typography_styled";
 
export const FAQ = ({data}) => {   
        return (         
         <Flex row>
                <Flex padding={'10px 0 0 0'} md={12}>
                  <Typography textAlign={'left'} fontWeight={"bold"}>{"Q: "}{data.question.length==0?"---": data.question} </Typography> 
                </Flex>
                <Flex padding={'0'}  md={12}>
                <Typography textAlign={'left'} margin={'5px 0 8px 0'}>{"A: "}{data.answer.length==0?"---":data.answer}</Typography> 
                </Flex>
         </Flex>
    
        )
    }
   