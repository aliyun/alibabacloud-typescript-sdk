// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePipelineManagementConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The list of access addresses of the Elasticsearch instance where Kibana is deployed after Kibana pipeline management is enabled.
   */
  endpoints?: string[];
  /**
   * @remarks
   * The ID of the Elasticsearch instance used for pipeline management.
   * 
   * @example
   * es-cn-n6w1o1x0w001c****
   */
  esInstanceId?: string;
  /**
   * @remarks
   * The password used to log on to Kibana.
   * 
   * @example
   * Qm7!ab****cd8Rst9
   */
  password?: string;
  /**
   * @remarks
   * The list of pipelines managed by Kibana.
   */
  pipelineIds?: string[];
  /**
   * @remarks
   * The pipeline management mode. Valid values:
   * 
   * - ES: Kibana pipeline management
   * - MULTIPLE_PIPELINE: configuration file management
   * 
   * @example
   * ES
   */
  pipelineManagementType?: string;
  /**
   * @remarks
   * The username used to log on to Kibana.
   * 
   * @example
   * elastic
   */
  userName?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can be up to 64 ASCII characters in length.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF****
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      endpoints: 'endpoints',
      esInstanceId: 'esInstanceId',
      password: 'password',
      pipelineIds: 'pipelineIds',
      pipelineManagementType: 'pipelineManagementType',
      userName: 'userName',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoints: { 'type': 'array', 'itemType': 'string' },
      esInstanceId: 'string',
      password: 'string',
      pipelineIds: { 'type': 'array', 'itemType': 'string' },
      pipelineManagementType: 'string',
      userName: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.endpoints)) {
      $dara.Model.validateArray(this.endpoints);
    }
    if(Array.isArray(this.pipelineIds)) {
      $dara.Model.validateArray(this.pipelineIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

