// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetVodDomainCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the certificate.
   * 
   * @example
   * cert_name
   */
  certName?: string;
  /**
   * @remarks
   * The accelerated domain name to which the certificate belongs. The domain name must use HTTPS acceleration.
   * 
   * The domain name must be an accelerated domain name that is added to ApsaraVideo VOD under the current account. You can call the [DescribeVodUserDomains](~~DescribeVodUserDomains~~) operation to query the domain name. If the domain name is not added, you must call the [AddVodDomain](~~AddVodDomain~~) operation to add the domain name. Before you add the domain name, you must complete the ICP filing and pass the domain name ownership verification.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  ownerId?: number;
  /**
   * @remarks
   * The content of the private key. This parameter is not required if the certificate is disabled. If you configure a certificate, enter the private key content.
   * 
   * @example
   * -----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCTI3+RDPNXuToZ\nvOsti1KV907HoDttFIC8x9G0nGDpgmoIeh05b99JwH0c39VvSTxGGUfaT8fiBYyY\nWLN79x+5t0AZ3bXhh5yloOpnzGUPkyXtR3z9fYWmqHeR12e1EzNMVOzfTtygDVSr\n2XlaAk/9o7kPFVrVVXy5QVxip9mTsg3G1l2SYDAUmt+OVbCMEvFjUzfJCKjhWuhx\nTElp5KYJQJ9lxUlChNoBrnZ8XHAVal34vhepp9GzGq/ZpF4x0JtHiCkgvDzhEh2B\ntHYahvSEYYrUvsMGf61GMt6grsLlzb76/Ftk4SlWlXMqsnRiCofucidMumCEfc3U\n4lzap2hZAgMBAAECggEAA6YLEySaMawQDOSWg9r7NakL6O8YHia2oQfG81a33/56\nBOMLT7nulGh7qcBCrYdoQVg95APbseb/kyUK8VlhzeQFiMaqzJCFccV9XozO2j2k\nwH8n8iy/SFBP47vO0GqNGHjYJVryJV1jQr4qMFFTnLdnPsChr53WsYzVfsRJBMyp\nQgk/iEWNnhqFkpeIAhtVN0CJkNNeFP3oYguNrK66+CnZdCCcx7fi7cdHL/dFgLrU\nEyoTNUz9HQLa2BzLiqQEPFrm/QYMjodI/fx9cfIBTeUy138PPvW/G0GTrJDvqFBM\n3QvbgfHdmOy+OAkQ5ymRV82OVee+BMcBIMkkx9o44QKBgQDHZOUraU1BAmBS8YpN\nOimIV3fKZwY9GTq3qr79ts5s7U0mc60CsS0PyMDIGgau19V3JFCgpnZ3KmDc7jTj\n9oGqSyjC8Y7bf6c76OUatzHjUWfLZbcmDvOwU3RQcYP1LUoVLSmmZnZZS8PlCyMH\nZnqWqnw302/n5NBVNTIcImK6OQKBgQC86ObjCipnLhbDVcDggxC4rqPyl8un4WkL\n5vQMCpuQnLLFDeNIWM3aOYalCC1kxbsNx4GrBAc1jgcX+v0q93bkzDoC5TFsjX2f\npinEqkk7qwyxPs2GysVqaK7aZ4tU/xzKVnE/sAI/d1H+yh3Mwxf8O+I5C3GCpKzq\nQMaDPGSfIQKBgG9HOLp8fxfb2qQPlw64eft***9RJeMtVF6yVPrFbfjOirL99b09\n4hcgA67pD3e+jqx6QOEXZZ/lr7881ZmvtfezEGGTbBXF7S/7Lvk06guiH9ocvxTn\nXUq3mH9Yirtm9iRRWyA5qKz3IrGOAJOdtqalKMQDJT32reoP0RJwgkbJAoGAV7kL\nZojU8f78AQ80Ns2GGUy3wzJsFvRclHNWBrVyUfACL/FoBrN+PAUUmlQ2yCHt39My\nSpjfRCZE8wTRRX+OzWZs1eVaUx9NI7LEmJe+1B91EGWqiRpmHCiqca89i2XAF9GW\nW02/bXtaLyfqOKir3axtO7Itrs4LoegchtqnmyECgYA26FQQ8O5QJ58IDkDwI2i2\nsMrn6/L/dvXefAOqWl4IdyH8liXxrPRZYxf0ETGr8CXtl/eCtJ3mAh+Zg4d6vrb4\n46zxQFpnxTc/Dd/D/xXFAHzQXQIfb9Y7GdkcX0zCsDtmMeAItLGRv1FkrFIqmEba\nP6YOYIQChNYsThsqCBeuPQ==\n-----END PRIVATE KEY-----
   */
  SSLPri?: string;
  /**
   * @remarks
   * Specifies whether to enable the HTTPS certificate. Valid values:
   * 
   * - **on**: enables the HTTPS certificate.
   * - **off**: disables the HTTPS certificate. This is the default value.
   * 
   * This parameter is required.
   * 
   * @example
   * off
   */
  SSLProtocol?: string;
  /**
   * @remarks
   * The content of the security certificate. This parameter is not required if the certificate is disabled. If you configure a certificate, enter the certificate content.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----\nMIIDEDCCAfigAwIBAgIUOoPyVbbvlvQ4dw1dPCxDJAuwHBEwDQYJKoZIhvcNAQEL\nBQAwKDEUMBIGA1UEAwwLZXhhbXBsZS5jb20xEDAOBgNVBAoMB0V4YW1wbGUwHhcN\nMjYxMTE4MTEwOTA0WhcNMzYxMTE1MTEwOTA0WjAoMRQwEgYDVQQDDAtleGFtcGxl\nLmNvbTEQMA4GA1UECgwHRXhhbXBsZTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCC\nAQoCggEBAJMjf5EM81e5Ohm86y2LUpX3TsegO20UgLzH0bScYOmCagh6HTlv30nA\nfRzf1W9JPEYZR9pPx+IFjJhYs3v3H7m3QBndteGHnKWg6mfMZQ+TJe1HfP19haao\nd5HXZ7UTM0xU7N9O3KANVKvZeVoCT/2juQ8VWtVVfLlBXGKn2ZOyDcbWXZJgMBSa\n345VsIwS8WNTN8kIqOFa6HFMSWnkpglAn2XFSUKE2gGudnxccBVqXfi+F6mn0bMa\nr9mkXjHQm0eIKSC8POESHYG0dhqG9IRhitS+wwZ/rUYy3qCuwuXNvvr8W2ThKVaV\ncyqydGIKh+5yJ0y6YIR9zdTiXNqnaFkCAwEAAaMyMDAwHQYDVR0OBBYEFDQCEckK\n4CKhjrDZX0ufCJec4QBWMA8GA1UdEwEB/wQFMAMB****DQYJKoZIhvcNAQELBQAD\nggEBAGXCLfIQZ2BOtUMaY1qEbhXY6ht1H98+Cs8ysZA81XTIDVdLcFVVP5SwR5VB\nC1rjPsI1ymhTQufxbcucjU/L8BtNUFFDco4yB3JzoYRzzx+MNq5JpfWCi33YmfG9\nDPlLQRUMnS6cJzJVTd55+BFs89e4o7p+Y1tmNbX0pOucSGAkNfHsti9R6MMkKWUV\n27IDzYapeBGH3/ysEWyEGV8L8jkkrM4WxVpggPOjaOJhJ7qSZgG83UdykTfH/99F\nsC4keWOjDK3ODSxBG+deFlmc0twZRBLdJTi3VCLoghSc/zbbhejaMXBCQnzBf2pu\nnh4rPhWlJX1fL5rY161XV+a7cWQ=\n-----END CERTIFICATE-----
   */
  SSLPub?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      certName: 'CertName',
      domainName: 'DomainName',
      ownerId: 'OwnerId',
      SSLPri: 'SSLPri',
      SSLProtocol: 'SSLProtocol',
      SSLPub: 'SSLPub',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certName: 'string',
      domainName: 'string',
      ownerId: 'number',
      SSLPri: 'string',
      SSLProtocol: 'string',
      SSLPub: 'string',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

