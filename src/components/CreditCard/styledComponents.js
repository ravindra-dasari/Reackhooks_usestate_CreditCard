import styled from 'styled-components'

export const Appcontainer = styled.div`
  display: flex;
  height: 100vh;

  @media screen and (max-width: 767px) {
    flex-direction: column;
  }
`

export const Cardcontainer = styled.div`
  width: 50%;
  background-color: #3b4b69;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;

  @media screen and (max-width: 767px) {
    width: 100%;
    height: 50vh;
  }
`

export const Heading = styled.h1`
  color: #ffd773;
  font-size: 32px;
  font-family: Roboto;
  margin-bottom: 40px;
`

export const Cards = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  background-position: center;
  width: 420px;
  height: 230px;
  border-radius: 16px;
  padding: 25px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  @media screen and (max-width: 767px) {
    width: 320px;
    height: 180px;
  }
`

export const Cardnum = styled.p`
  color: #ffffff;
  font-size: 28px;
  font-family: Roboto;
  margin-bottom: 25px;
`

export const Holdername = styled.p`
  color: #d3d9e0;
  font-size: 14px;
  font-family: Roboto;
  margin: 0;
`

export const Name = styled.p`
  color: #ffffff;
  font-size: 20px;
  font-family: Roboto;
  margin-top: 6px;
`

export const Paymentcontainer = styled.div`
  width: 50%;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;

  @media screen and (max-width: 767px) {
    width: 100%;
    height: 50vh;
  }
`

export const Subcontainer = styled.div`
  width: 380px;
  border: 1px solid #c3cad9;
  border-radius: 10px;
  padding: 30px;
  display: flex;
  flex-direction: column;
`

export const Payheading = styled.h1`
  color: #344e7a;
  font-size: 24px;
  font-family: Roboto;
  text-align: center;
`

export const Cardnumber = styled.input`
  height: 45px;
  border: 1px solid #c3cad9;
  border-radius: 5px;
  padding: 10px;
  margin-bottom: 15px;
  outline: none;
  font-size: 16px;
`

export const Owner = styled.input`
  height: 45px;
  border: 1px solid #c3cad9;
  border-radius: 5px;
  padding: 10px;
  outline: none;
  font-size: 16px;
`
