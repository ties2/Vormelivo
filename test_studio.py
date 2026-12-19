import unittest, tempfile, pathlib, json, hmac, hashlib
import studio as s
class StudioTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); s.DB=str(pathlib.Path(self.tmp.name)/'test.db'); s.LIVE=False; s.init()
        self.brief={'business':'Bloom Studio','sector':'Florist','audience':'Local shoppers','offer':'Seasonal bouquets','language':'en','plan':'growth'}
    def tearDown(self): self.tmp.cleanup()
    def test_pipeline(self):
        o=s.sales_agent(self.brief); self.assertEqual(o['status'],'pending')
        self.assertFalse(s.process_one()); s.checkout(o); self.assertEqual(s.order(o['id'])['status'],'paid')
        self.assertTrue(s.process_one()); o=s.order(o['id']); self.assertEqual(o['status'],'ready'); self.assertEqual(len(json.loads(o['result'])['posts']),14); self.assertIn(b'Caption',s.csv_result(o)); self.assertFalse(s.process_one())
    def test_wrong_payment_and_duplicate(self):
        o=s.sales_agent(self.brief)
        with self.assertRaises(ValueError): s.confirm_payment(o['id'],'demo',1,'eur')
        self.assertTrue(s.confirm_payment(o['id'],'demo',2900,'eur')); self.assertFalse(s.confirm_payment(o['id'],'demo',2900,'eur'))
    def test_webhook(self):
        b=b'{"type":"test"}'; sig=hmac.new(b'secret',b'1000.'+b,hashlib.sha256).hexdigest(); self.assertEqual(s.verify_webhook(b,'t=1000,v1='+sig,'secret',1000)['type'],'test')
        with self.assertRaises(ValueError): s.verify_webhook(b,'t=1000,v1=bad','secret',1000)
        with self.assertRaises(ValueError): s.verify_webhook(b,'t=1000,v1='+sig,'secret',1400)
    def test_bad_order(self):
        with self.assertRaises(ValueError): s.sales_agent(dict(self.brief,plan='fake'))
    def test_bad_qa(self):
        with self.assertRaises(ValueError): s.qa_agent(self.brief,{'posts':[]},14)
if __name__=='__main__': unittest.main()
