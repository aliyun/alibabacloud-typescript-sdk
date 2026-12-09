// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKibanaPvlNetworkRequest extends $dara.Model {
  /**
   * @remarks
   * The endpoint name.
   * 
   * @example
   * es-cn-text-kibana
   */
  endpointName?: string;
  /**
   * @remarks
   * The list of security groups.
   */
  securityGroups?: string[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * @example
   * 12345678-1234-4321-8765-123456789abc
   */
  clientToken?: string;
  /**
   * @remarks
   * The Kibana private link ID.
   * 
   * @example
   * es-cn-vo93ngti8000a****-kibana-internal-internal
   */
  pvlId?: string;
  static names(): { [key: string]: string } {
    return {
      endpointName: 'endpointName',
      securityGroups: 'securityGroups',
      clientToken: 'clientToken',
      pvlId: 'pvlId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointName: 'string',
      securityGroups: { 'type': 'array', 'itemType': 'string' },
      clientToken: 'string',
      pvlId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.securityGroups)) {
      $dara.Model.validateArray(this.securityGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

