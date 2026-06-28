import {useState} from 'react'
import {
  Appcontainer,
  Cardcontainer,
  Heading,
  Cards,
  Cardnum,
  Holdername,
  Name,
  Paymentcontainer,
  Subcontainer,
  Payheading,
  Cardnumber,
  Owner,
} from './styledComponents'

function CreditCard() {
  const [cardnum, setcardnum] = useState('')
  const [cardername, setname] = useState('')

  const onChangenum = e => {
    setcardnum(e.target.value)
  }

  const onChangename = e => {
    setname(e.target.value)
  }
  return (
    <Appcontainer>
      <Cardcontainer>
        <Heading>CREDIT CARD</Heading>
        <Cards data-testid="creditCard">
          <Cardnum>{cardnum}</Cardnum>
          <Holdername>CARDHOLDER NAME</Holdername>
          <Name>{cardername.toUpperCase()}</Name>
        </Cards>
      </Cardcontainer>

      <Paymentcontainer>
        <Subcontainer>
          <Payheading>Payment Method</Payheading>
          <Cardnumber
            type="text"
            value={cardnum}
            placeholder="Card Number"
            onChange={onChangenum}
          />
          <Owner
            type="text"
            value={cardername}
            placeholder="Cardholder Name"
            onChange={onChangename}
          />
        </Subcontainer>
      </Paymentcontainer>
    </Appcontainer>
  )
}

export default CreditCard
