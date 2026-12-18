// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SinkHttpsParametersBody extends $dara.Model {
  /**
   * @remarks
   * Form
   * 
   * @example
   * TEMPLATE
   */
  form?: string;
  /**
   * @remarks
   * Template
   * 
   * @example
   * {"message":"${message}"}
   */
  template?: string;
  /**
   * @remarks
   * Value
   * 
   * @example
   * {"message":"$.data.message"}
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersTlsCaCertId extends $dara.Model {
  /**
   * @remarks
   * The method used to generate the parameter value. Valid values:
   * - CONSTANT: Constant.
   * - JSONPATH: Extracted from the event content.
   * - TEMPLATE: Template.
   * Default value: CONSTANT.
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * The template content. This parameter is required when Form is set to TEMPLATE.
   * 
   * @example
   * ${tlsCaCertId}
   */
  template?: string;
  /**
   * @remarks
   * The parameter value. Specify the ID of the CA certificate in CAS.
   * 
   * @example
   * 1234567-cn-hangzhou
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersTlsClientCertId extends $dara.Model {
  /**
   * @remarks
   * The method used to generate the parameter value. Valid values:
   * - CONSTANT: Constant.
   * - JSONPATH: Extracted from the event content.
   * - TEMPLATE: Template.
   * Default value: CONSTANT.
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * The template content. This parameter is required when Form is set to TEMPLATE.
   * 
   * @example
   * ${tlsClientCertId}
   */
  template?: string;
  /**
   * @remarks
   * The parameter value. Specify the ID of the client certificate in CAS.
   * 
   * @example
   * 7654321-cn-hangzhou
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersTlsEnabled extends $dara.Model {
  /**
   * @remarks
   * The method used to generate the parameter value. Valid values:
   * - CONSTANT: Constant.
   * - JSONPATH: Extracted from the event content.
   * - TEMPLATE: Template.
   * Default value: CONSTANT.
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * The template content. This parameter is required when Form is set to TEMPLATE.
   * 
   * @example
   * ${tlsEnabled}
   */
  template?: string;
  /**
   * @remarks
   * The parameter value. Specify whether to enable TLS. Valid values: true and false.
   * 
   * @example
   * true
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersTlsProtocols extends $dara.Model {
  /**
   * @remarks
   * The method used to generate the parameter value. Valid values:
   * - CONSTANT: Constant.
   * - JSONPATH: Extracted from the event content.
   * - TEMPLATE: Template.
   * Default value: CONSTANT.
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * The template content. This parameter is required when Form is set to TEMPLATE.
   * 
   * @example
   * ${tlsProtocols}
   */
  template?: string;
  /**
   * @remarks
   * The parameter value. Specify the allowed TLS protocol versions. Separate multiple versions with commas (,).
   * 
   * @example
   * TLSv1.2,TLSv1.3
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersTlsRoleName extends $dara.Model {
  /**
   * @remarks
   * The method used to generate the parameter value. Valid values:
   * - CONSTANT: Constant.
   * - JSONPATH: Extracted from the event content.
   * - TEMPLATE: Template.
   * Default value: CONSTANT.
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * The template content. This parameter is required when Form is set to TEMPLATE.
   * 
   * @example
   * ${tlsRoleName}
   */
  template?: string;
  /**
   * @remarks
   * The parameter value. Specify the name of the RAM role.
   * 
   * @example
   * AliyunEventBridgeAccessingCASRole
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersTlsVerifyHostname extends $dara.Model {
  /**
   * @remarks
   * The method used to generate the parameter value. Valid values:
   * - CONSTANT: Constant.
   * - JSONPATH: Extracted from the event content.
   * - TEMPLATE: Template.
   * Default value: CONSTANT.
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * The template content. This parameter is required when Form is set to TEMPLATE.
   * 
   * @example
   * ${tlsVerifyHostname}
   */
  template?: string;
  /**
   * @remarks
   * The parameter value. Specify whether to verify the hostname in the server certificate. Valid values: true and false.
   * 
   * @example
   * true
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParametersURL extends $dara.Model {
  /**
   * @remarks
   * Form
   * 
   * @example
   * CONSTANT
   */
  form?: string;
  /**
   * @remarks
   * Template
   * 
   * @example
   * https://${host}/events
   */
  template?: string;
  /**
   * @remarks
   * Value
   * 
   * @example
   * https://example.com/events
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      form: 'Form',
      template: 'Template',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      form: 'string',
      template: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SinkHttpsParameters extends $dara.Model {
  /**
   * @remarks
   * HTTP Body
   */
  body?: SinkHttpsParametersBody;
  /**
   * @remarks
   * The HTTP method.
   * 
   * @example
   * POST
   */
  method?: string;
  /**
   * @remarks
   * The network type. Valid values: PrivateNetwork and PublicNetwork.
   * 
   * @example
   * PublicNetwork
   */
  networkType?: string;
  /**
   * @remarks
   * The security group.
   * 
   * @example
   * sg-a1b2c3d4e5f6g7h8i9j0
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The ID of the CA trust certificate. This parameter is required when TLS is enabled. The ID refers to the CA certificate uploaded in Certificate Management Service (CAS). It is used to verify the validity of the HTTPS server certificate and prevent man-in-the-middle attacks.
   * 
   * @example
   * {"Value":"1234567-cn-hangzhou","Form":"CONSTANT"}
   */
  tlsCaCertId?: SinkHttpsParametersTlsCaCertId;
  /**
   * @remarks
   * The ID of the client certificate. This parameter is required for mutual TLS (mTLS) authentication. The ID refers to the client certificate uploaded in CAS. After this parameter is configured, mTLS authentication is enabled, and the HTTPS server verifies the identity of the client.
   * 
   * @example
   * {"Value":"7654321-cn-hangzhou","Form":"CONSTANT"}
   */
  tlsClientCertId?: SinkHttpsParametersTlsClientCertId;
  /**
   * @remarks
   * Specifies whether to enable custom TLS configuration. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * If enabled, you can configure one-way or mutual TLS (mTLS) authentication by using TlsCaCertId and TlsClientCertId.
   * 
   * @example
   * {"Value":"true","Form":"CONSTANT"}
   */
  tlsEnabled?: SinkHttpsParametersTlsEnabled;
  /**
   * @remarks
   * The allowed TLS TLS versions. Separate multiple versions with commas (,). If this parameter is not specified, the default TLS versions of the server are used.
   * 
   * @example
   * {"Value":"TLSv1.2,TLSv1.3","Form":"CONSTANT"}
   */
  tlsProtocols?: SinkHttpsParametersTlsProtocols;
  /**
   * @remarks
   * The name of the RAM role. This role provides authorization for the event bus EventBridge to read the certificate content in CAS. You must create the role in the Resource Access Management (RAM) console and update the Settings to set the trusted service to the event bus.
   * 
   * @example
   * {"Value":"AliyunEventBridgeAccessingCASRole","Form":"CONSTANT"}
   */
  tlsRoleName?: SinkHttpsParametersTlsRoleName;
  /**
   * @remarks
   * Specifies whether to verify the hostname in the server certificate. Valid values:
   * - true: Verified.
   * - false: Not verified.
   * Default value: true.
   * 
   * @example
   * {"Value":"true","Form":"CONSTANT"}
   */
  tlsVerifyHostname?: SinkHttpsParametersTlsVerifyHostname;
  /**
   * @remarks
   * HTTP Token
   * 
   * @example
   * token-****
   */
  token?: string;
  /**
   * @remarks
   * The HTTP/HTTPS URL.
   */
  URL?: SinkHttpsParametersURL;
  /**
   * @remarks
   * The vSwitch IDs.
   * 
   * @example
   * vsw-a1b2c3d4e5f6g7h8i9j0k
   */
  vSwitchIds?: string;
  /**
   * @remarks
   * vpc ID
   * 
   * @example
   * vpc-a1b2c3d4e5f6g7h8i9j0k
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'Body',
      method: 'Method',
      networkType: 'NetworkType',
      securityGroupId: 'SecurityGroupId',
      tlsCaCertId: 'TlsCaCertId',
      tlsClientCertId: 'TlsClientCertId',
      tlsEnabled: 'TlsEnabled',
      tlsProtocols: 'TlsProtocols',
      tlsRoleName: 'TlsRoleName',
      tlsVerifyHostname: 'TlsVerifyHostname',
      token: 'Token',
      URL: 'URL',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: SinkHttpsParametersBody,
      method: 'string',
      networkType: 'string',
      securityGroupId: 'string',
      tlsCaCertId: SinkHttpsParametersTlsCaCertId,
      tlsClientCertId: SinkHttpsParametersTlsClientCertId,
      tlsEnabled: SinkHttpsParametersTlsEnabled,
      tlsProtocols: SinkHttpsParametersTlsProtocols,
      tlsRoleName: SinkHttpsParametersTlsRoleName,
      tlsVerifyHostname: SinkHttpsParametersTlsVerifyHostname,
      token: 'string',
      URL: SinkHttpsParametersURL,
      vSwitchIds: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    if(this.tlsCaCertId && typeof (this.tlsCaCertId as any).validate === 'function') {
      (this.tlsCaCertId as any).validate();
    }
    if(this.tlsClientCertId && typeof (this.tlsClientCertId as any).validate === 'function') {
      (this.tlsClientCertId as any).validate();
    }
    if(this.tlsEnabled && typeof (this.tlsEnabled as any).validate === 'function') {
      (this.tlsEnabled as any).validate();
    }
    if(this.tlsProtocols && typeof (this.tlsProtocols as any).validate === 'function') {
      (this.tlsProtocols as any).validate();
    }
    if(this.tlsRoleName && typeof (this.tlsRoleName as any).validate === 'function') {
      (this.tlsRoleName as any).validate();
    }
    if(this.tlsVerifyHostname && typeof (this.tlsVerifyHostname as any).validate === 'function') {
      (this.tlsVerifyHostname as any).validate();
    }
    if(this.URL && typeof (this.URL as any).validate === 'function') {
      (this.URL as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

