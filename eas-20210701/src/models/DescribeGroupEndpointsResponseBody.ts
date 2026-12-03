// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGroupEndpointsResponseBodyEndpoints extends $dara.Model {
  /**
   * @remarks
   * The backend access ID, which depends on the EndpointType:
   * - DefaultGateway: default
   * - PrivateGateway: the dedicated gateway ID
   * - Nlb: the NLB instance ID
   * - Nacos: the Nacos instance ID
   * 
   * @example
   * gw-26340kjxjx8l3r****
   */
  backendId?: string;
  /**
   * @remarks
   * The access method for the service endpoint. Valid values:
   * - DefaultGateway: shared gateway
   * - PrivateGateway: dedicated gateway
   * - Nlb: attached NLB
   * - Nacos: attached Nacos
   * 
   * @example
   * PrivateGateway
   */
  endpointType?: string;
  /**
   * @remarks
   * The complete access address.
   */
  internetEndpoints?: string[];
  /**
   * @remarks
   * The complete access address.
   */
  intranetEndpoints?: string[];
  /**
   * @remarks
   * The address type. Valid values:
   * - Group: service group address
   * 
   * @example
   * Group
   */
  pathType?: string;
  /**
   * @remarks
   * The port. This parameter has a value only when NLB or Nacos is attached.
   * 
   * @example
   * 8080
   */
  port?: number;
  static names(): { [key: string]: string } {
    return {
      backendId: 'BackendId',
      endpointType: 'EndpointType',
      internetEndpoints: 'InternetEndpoints',
      intranetEndpoints: 'IntranetEndpoints',
      pathType: 'PathType',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendId: 'string',
      endpointType: 'string',
      internetEndpoints: { 'type': 'array', 'itemType': 'string' },
      intranetEndpoints: { 'type': 'array', 'itemType': 'string' },
      pathType: 'string',
      port: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.internetEndpoints)) {
      $dara.Model.validateArray(this.internetEndpoints);
    }
    if(Array.isArray(this.intranetEndpoints)) {
      $dara.Model.validateArray(this.intranetEndpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeGroupEndpointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The service token.
   * 
   * @example
   * Nzc5N2FhNTM4OTQ0YzBmYTIy****ZTUxN2NkYjg4MTJmMWQxZmY1****
   */
  accessToken?: string;
  /**
   * @remarks
   * The list of group endpoints.
   */
  endpoints?: DescribeGroupEndpointsResponseBodyEndpoints[];
  /**
   * @remarks
   * The response description.
   * 
   * @example
   * Execution succeeded
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 890772EF-3AD6-129A-8E15-8F349C944783
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accessToken: 'AccessToken',
      endpoints: 'Endpoints',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessToken: 'string',
      endpoints: { 'type': 'array', 'itemType': DescribeGroupEndpointsResponseBodyEndpoints },
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpoints)) {
      $dara.Model.validateArray(this.endpoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

