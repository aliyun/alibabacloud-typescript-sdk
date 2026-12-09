// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelCloneNamespaceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the source workspace. Set this parameter to the SourceInstanceId value specified when the cloning task was initiated.
   * 
   * This parameter is required.
   * 
   * @example
   * f-cn-wwo36qj****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the source project workspace. Set this parameter to the SourceNamespace value specified when the cloning task was initiated.
   * 
   * This parameter is required.
   * 
   * @example
   * di-59084344584****
   */
  namespace?: string;
  /**
   * @remarks
   * The region ID of the cloning task.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      namespace: 'Namespace',
      region: 'Region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      namespace: 'string',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

