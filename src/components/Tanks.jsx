import { BsFillEmojiFrownFill, BsFillEmojiHeartEyesFill, BsFillEmojiNeutralFill, BsFillEmojiSmileFill } from 'react-icons/bs'
import './Tanks.css'



const emojiData = {
  unsatisfied: <BsFillEmojiFrownFill />,
  neutral: <BsFillEmojiNeutralFill />,
  satisfied: <BsFillEmojiSmileFill />,
  very_satisfied: <BsFillEmojiHeartEyesFill />
}


const Tanks = ({data}) => {
  return (
    <div className="tanks-container">
      <h2>Falta Pouco...</h2>
      <p>Asua opinião é muito importante, e breve você reberá um cupom de 10% de
        desconto para sua próxima compra</p>
      <p>Para concluir sua avaliação, por favor, clique no botão de Enviar abaixo</p>
      <h3>Aqui está o resumo da sua avaliação {data.name}:</h3>
      <p className="review-data">
        <span>Satifação com o produto :</span>
        {emojiData[data.review]}  
      </p>
      <p className="review-data">
        <span>Comentario:</span>
        {data.comment}
      </p>
    </div>
  )
}

export default Tanks