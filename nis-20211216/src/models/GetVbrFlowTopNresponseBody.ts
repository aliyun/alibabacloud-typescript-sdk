// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVbrFlowTopNResponseBodyVirtualBorderRouterFlowlogTopN extends $dara.Model {
  /**
   * @remarks
   * The account ID.
   * 
   * @example
   * 156237031628****
   */
  accountId?: string;
  /**
   * @remarks
   * The ID of the CEN connection.
   * 
   * @example
   * tr-attach-u6v1j3jre0fe9h****
   */
  attachmentId?: string;
  /**
   * @remarks
   * The total traffic volume within the specified time period.
   * 
   * @example
   * 108
   */
  bytes?: number;
  /**
   * @remarks
   * The cloud IP address.
   * 
   * @example
   * 120.24.X.X
   */
  cloudIp?: string;
  /**
   * @remarks
   * The cloud port.
   * 
   * @example
   * 80
   */
  cloudPort?: string;
  /**
   * @remarks
   * The cloud region corresponding to the cloud IP address.
   * 
   * @example
   * cn-shanghai
   */
  cloudRegion?: string;
  /**
   * @remarks
   * The data center IP address.
   * 
   * @example
   * 222.85.X.X
   */
  otherIp?: string;
  /**
   * @remarks
   * The data center port.
   * 
   * @example
   * 10965
   */
  otherPort?: string;
  /**
   * @remarks
   * The total number of packets sent within the specified time period.
   * 
   * @example
   * 66
   */
  packets?: number;
  /**
   * @remarks
   * The protocol number.
   * 
   * @example
   * 6
   */
  protocol?: string;
  /**
   * @remarks
   * The ID of the Virtual Border Router (VBR).
   * 
   * @example
   * vbr-k1atj46citwuek42j****
   */
  virtualBorderRouterId?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      attachmentId: 'AttachmentId',
      bytes: 'Bytes',
      cloudIp: 'CloudIp',
      cloudPort: 'CloudPort',
      cloudRegion: 'CloudRegion',
      otherIp: 'OtherIp',
      otherPort: 'OtherPort',
      packets: 'Packets',
      protocol: 'Protocol',
      virtualBorderRouterId: 'VirtualBorderRouterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      attachmentId: 'string',
      bytes: 'number',
      cloudIp: 'string',
      cloudPort: 'string',
      cloudRegion: 'string',
      otherIp: 'string',
      otherPort: 'string',
      packets: 'number',
      protocol: 'string',
      virtualBorderRouterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVbrFlowTopNResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A7F0D6EC-E19E-58AC-AC9F-08036763960F
   */
  requestId?: string;
  /**
   * @remarks
   * The list of hybrid cloud traffic detail rankings.
   */
  virtualBorderRouterFlowlogTopN?: GetVbrFlowTopNResponseBodyVirtualBorderRouterFlowlogTopN[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      virtualBorderRouterFlowlogTopN: 'VirtualBorderRouterFlowlogTopN',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      virtualBorderRouterFlowlogTopN: { 'type': 'array', 'itemType': GetVbrFlowTopNResponseBodyVirtualBorderRouterFlowlogTopN },
    };
  }

  validate() {
    if(Array.isArray(this.virtualBorderRouterFlowlogTopN)) {
      $dara.Model.validateArray(this.virtualBorderRouterFlowlogTopN);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

