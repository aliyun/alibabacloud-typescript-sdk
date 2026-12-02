// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UntagResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to delete all tags attached to the SMC resources. This parameter takes effect only when `TagKey.N` is not specified in the request. Valid values:
   * 
   * - true: Deletes all tags attached to the specified SMC resources. If no tags are attached to the specified SMC resources, no action is performed.
   * - false: Does not delete any tags attached to the specified SMC resources.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  all?: boolean;
  ownerId?: number;
  /**
   * @remarks
   * The IDs of the SMC resources. SMC resources include migration sources and migration tasks. Valid values of N: 1 to 50.
   * 
   * This parameter is required.
   * 
   * @example
   * s-bw526m1vi6x20c6g****
   */
  resourceId?: string[];
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The SMC resource type. Valid values:
   * 
   * - sourceserver: migration source
   * 
   * - replicationjob: migration task
   * 
   * This parameter is required.
   * 
   * @example
   * sourceserver
   */
  resourceType?: string;
  /**
   * @remarks
   * The tag keys of the SMC resources. Tag keys are case-sensitive. Valid values of N: 1 to 20.
   * 
   * @example
   * TestKey
   */
  tagKey?: string[];
  static names(): { [key: string]: string } {
    return {
      all: 'All',
      ownerId: 'OwnerId',
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceType: 'ResourceType',
      tagKey: 'TagKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      ownerId: 'number',
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourceOwnerAccount: 'string',
      resourceType: 'string',
      tagKey: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    if(Array.isArray(this.tagKey)) {
      $dara.Model.validateArray(this.tagKey);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

