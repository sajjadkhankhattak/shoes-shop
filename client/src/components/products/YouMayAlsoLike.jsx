import { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';
import api from '../../api/axios';

const YouMayAlsoLike = ({ category, currentProductId }) => {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    if (!category) return;
    const fetchRecs = async () => {
      try {
        const { data } = await api.get(`/products?category=${category}&limit=5`);
        const filtered = data.products.filter((p) => p._id !== currentProductId).slice(0, 4);
        setRecommendations(filtered);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
      }
    };
    fetchRecs();
  }, [category, currentProductId]);

  if (!recommendations.length) return null;

  return (
    <div className="mt-5 pt-4 border-top">
      <h3 className="fw-bold mb-4" style={{ fontSize: '1.5rem' }}>
        You May Also Like
      </h3>
      <Row className="g-3">
        {recommendations.map((prod) => (
          <Col xs={6} md={3} key={prod._id}>
            <ProductCard product={prod} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default YouMayAlsoLike;
