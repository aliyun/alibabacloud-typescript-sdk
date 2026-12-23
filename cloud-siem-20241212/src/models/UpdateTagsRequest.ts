// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTagsRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the returned message. Set the value to zh for Chinese or en for English. Explicitly specify this parameter.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center of Cloud Threat Detection and Response (CTDR) is located. Use cn-hangzhou for the Chinese mainland and ap-southeast-1 for regions outside China.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The remark for this tag update.
   * 
   * @example
   * Alert review completed
   */
  remark?: string;
  /**
   * @remarks
   * The UID of the member accounts specified when the administrator switches to the member accounts perspective.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The operation perspective. A value of 0 indicates the current account, and a value of 1 indicates all accounts in the enterprise.
   * 
   * @example
   * 0
   */
  roleType?: number;
  /**
   * @remarks
   * The list of custom tags to be retained after the update. The service removes leading and trailing spaces, empty tags, and duplicates. Passing an empty list clears the custom tags of the target.
   */
  tags?: string[];
  /**
   * @remarks
   * The association information of the target. When updating entity tags, pass a JSON object string containing incident_uuid to specify the incident to which the entity belongs. If the associated incident is missing, the entity tags are not updated.
   * 
   * @example
   * {"incident_uuid":"85ea4241-798f-4684-a876-65d4f0c3****"}
   */
  targetRelation?: string;
  /**
   * @remarks
   * The object type associated with the label. alert indicates alerting, incident indicates an event, and entity indicates an entity.
   * 
   * @example
   * entity
   */
  targetType?: string;
  /**
   * @remarks
   * The UUID of the object whose tags are to be updated. Specify the UUID of the alert, incident, or entity based on TargetType.
   * 
   * @example
   * a2d7c854df624c2aa5ec7f34a1b3****
   */
  targetUuid?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      regionId: 'RegionId',
      remark: 'Remark',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      tags: 'Tags',
      targetRelation: 'TargetRelation',
      targetType: 'TargetType',
      targetUuid: 'TargetUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      regionId: 'string',
      remark: 'string',
      roleFor: 'number',
      roleType: 'number',
      tags: { 'type': 'array', 'itemType': 'string' },
      targetRelation: 'string',
      targetType: 'string',
      targetUuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

