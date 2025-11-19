
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Container, Row,Col } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Home() {
  // const [test, setTest] = useState("to useState")

  // const [demo, setDemo] = useState(0);
  // useEffect(() => {
  //   setTimeout(() => {
  //     setDemo((demo) => demo - 1);
  //   },1000);
  // });


  //   const [test, setTest] = useState([])

  //   useEffect(() => {
  //     axios.get('')
  //       .then(res => {
  //         setTest(res.data);
  //       });
  //     .catch (err => {
  //       console.log(err);
  //     })
  // },[]);
  const [demo, setDemo] = useState([])
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        setDemo(res.data);
      })
      .catch(err => {
        console.log(err);
      })
  }, [])
  return (
    <>
      {/* <h1>Welcome {test}</h1> */}
      {/* <h1>This is counter value {demo}</h1> */}
      {/* <h1>Welcome {test}</h1> */}



      {/* <button onClick={ () => setTest("to useState")}>click here</button> */}


      {/* <Container>
      <Row>
        {test.map((a, id) => (
        <Col md={3}>
          <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src="holder.js/100px180" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up the
                bulk of the card's content.
              </Card.Text>
              <Button variant="primary">Go somewhere</Button>
            </Card.Body>
          </Card>
        </Col>
        ))}
      </Row>
    </Container> */}

      <Container>
        <Row>
          {demo.map((a, id) => (
          <Col md={3}>
            <Card style={{ width: '18rem' }}>
              <Card.Img variant="top" src="holder.js/100px180" />
              <Card.Body>
                <Card.Title>{a.title}</Card.Title>
                <Card.Text>
                    {a.body}
                </Card.Text>
                <Button variant="primary">Go somewhere</Button>
              </Card.Body>
            </Card>
          </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default Home;
