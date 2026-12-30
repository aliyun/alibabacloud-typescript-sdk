// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEgressProxyGatewayAttributeRequestAddListenerProperties extends $dara.Model {
  /**
   * @remarks
   * The listener port number.
   * 
   * Valid values: **1** to **65535**.
   * 
   * This parameter is required.
   * 
   * @example
   * 80
   */
  port?: number;
  /**
   * @remarks
   * The protocol type of the listener. Valid values:
   * 
   * - **HTTP**: HTTP.
   * 
   * - **HTTPS**: HTTPS.
   * 
   * This parameter is required.
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      port: 'Port',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      port: 'number',
      protocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyGatewayAttributeRequestRemoveListenerProperties extends $dara.Model {
  /**
   * @remarks
   * The listener port number.
   * 
   * Valid values: **1** to **65535**.
   * 
   * This parameter is required.
   * 
   * @example
   * 8080
   */
  port?: number;
  /**
   * @remarks
   * The protocol type of the listener. Valid values:
   * 
   * - **HTTP**: HTTP.
   * 
   * - **HTTPS**: HTTPS.
   * 
   * This parameter is required.
   * 
   * @example
   * HTTPS
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      port: 'Port',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      port: 'number',
      protocol: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyGatewayAttributeRequestTlsInterceptProperties extends $dara.Model {
  /**
   * @remarks
   * The ID of the private CA certificate.
   * 
   * - This parameter is required when **TlsInterceptMode** is set to **enable**.
   * - Do not specify this parameter when **TlsInterceptMode** is set to **disable**.
   * 
   * @example
   * 1f01a6f9-a0e7-64e5-9d3c-29c056****
   */
  privateCaCertificateId?: string;
  /**
   * @remarks
   * Specifies whether to enable TLS interception. Valid values:
   * 
   * - **enable**: enables TLS interception.
   * 
   * - **disable**: disables TLS interception.
   * 
   * This parameter is required.
   * 
   * @example
   * enable
   */
  tlsInterceptMode?: string;
  static names(): { [key: string]: string } {
    return {
      privateCaCertificateId: 'PrivateCaCertificateId',
      tlsInterceptMode: 'TlsInterceptMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      privateCaCertificateId: 'string',
      tlsInterceptMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateEgressProxyGatewayAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The listeners to add.
   * 
   * Listeners in the same gateway instance cannot use the same port.
   */
  addListenerProperties?: UpdateEgressProxyGatewayAttributeRequestAddListenerProperties[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > Note If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request is unique.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B******
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the default egress IP pool.
   * 
   * @example
   * eppool-gw80d96a96ca0b00****
   */
  defaultEgressProxyIpPoolId?: string;
  /**
   * @remarks
   * The description of the egress proxy gateway instance.
   * 
   * The description must be 2 to 256 characters in length and can contain Chinese characters, letters, digits, commas (,), periods (.), semicolons (;), forward slashes (/), at signs (@), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * 
   * - **true**: performs a dry run without updating the gateway information. The system checks whether required parameters are specified, the request format is valid, and service limits are met. If the request fails the dry run, an error message is returned. If the request passes the dry run, the DryRunOperation error code is returned.
   * 
   * - **false** (default): performs a dry run and sends the actual request. If the request passes the dry run, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the egress proxy gateway instance.
   * 
   * This parameter is required.
   * 
   * @example
   * epg-gw80bb6a94f835db****
   */
  egressProxyGatewayId?: string;
  /**
   * @remarks
   * The name of the egress proxy gateway instance.
   * 
   * The name must be 2 to 128 characters in length. It must start with a letter or a Chinese character and can contain Chinese characters, letters, digits, periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testEpg
   */
  egressProxyGatewayName?: string;
  /**
   * @remarks
   * The listeners to remove.
   */
  removeListenerProperties?: UpdateEgressProxyGatewayAttributeRequestRemoveListenerProperties[];
  /**
   * @remarks
   * The TLS interception configuration of the egress proxy gateway instance.
   */
  tlsInterceptProperties?: UpdateEgressProxyGatewayAttributeRequestTlsInterceptProperties;
  static names(): { [key: string]: string } {
    return {
      addListenerProperties: 'AddListenerProperties',
      clientToken: 'ClientToken',
      defaultEgressProxyIpPoolId: 'DefaultEgressProxyIpPoolId',
      description: 'Description',
      dryRun: 'DryRun',
      egressProxyGatewayId: 'EgressProxyGatewayId',
      egressProxyGatewayName: 'EgressProxyGatewayName',
      removeListenerProperties: 'RemoveListenerProperties',
      tlsInterceptProperties: 'TlsInterceptProperties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addListenerProperties: { 'type': 'array', 'itemType': UpdateEgressProxyGatewayAttributeRequestAddListenerProperties },
      clientToken: 'string',
      defaultEgressProxyIpPoolId: 'string',
      description: 'string',
      dryRun: 'boolean',
      egressProxyGatewayId: 'string',
      egressProxyGatewayName: 'string',
      removeListenerProperties: { 'type': 'array', 'itemType': UpdateEgressProxyGatewayAttributeRequestRemoveListenerProperties },
      tlsInterceptProperties: UpdateEgressProxyGatewayAttributeRequestTlsInterceptProperties,
    };
  }

  validate() {
    if(Array.isArray(this.addListenerProperties)) {
      $dara.Model.validateArray(this.addListenerProperties);
    }
    if(Array.isArray(this.removeListenerProperties)) {
      $dara.Model.validateArray(this.removeListenerProperties);
    }
    if(this.tlsInterceptProperties && typeof (this.tlsInterceptProperties as any).validate === 'function') {
      (this.tlsInterceptProperties as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

