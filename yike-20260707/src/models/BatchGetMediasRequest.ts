// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetMediasRequest extends $dara.Model {
  /**
   * @remarks
   * The validity period of the authenticated file access URL. Unit: seconds.
   * 
   * @example
   * 3600
   */
  authTimeout?: number;
  /**
   * @remarks
   * The business configurations in JSON string format.
   * 
   * @example
   * {"test":"codex"}
   */
  bizConfig?: string;
  /**
   * @remarks
   * Specifies whether to query public media assets.
   * 
   * @example
   * false
   */
  isPublicAsset?: boolean;
  /**
   * @remarks
   * The IDs of all media assets to be queried, separated by commas.
   * 
   * @example
   * ******b48fb04483915d4f2cd8******,******c48fb37407365d4f2cd8******
   */
  mediaIds?: string;
  /**
   * @remarks
   * The project ID, used to filter media assets under a specified project. If both ProjectId and ProductionId in BizConfig are specified, ProjectId takes precedence.
   * 
   * @example
   * pd_123456
   */
  projectId?: string;
  /**
   * @remarks
   * The custom unique identifiers defined by the customer.
   * 
   * @example
   * md435****36754,md435****34138
   */
  referenceIds?: string;
  /**
   * @remarks
   * Specifies whether to return dynamic metadata.
   */
  returnDynamicMeta?: boolean;
  static names(): { [key: string]: string } {
    return {
      authTimeout: 'AuthTimeout',
      bizConfig: 'BizConfig',
      isPublicAsset: 'IsPublicAsset',
      mediaIds: 'MediaIds',
      projectId: 'ProjectId',
      referenceIds: 'ReferenceIds',
      returnDynamicMeta: 'ReturnDynamicMeta',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authTimeout: 'number',
      bizConfig: 'string',
      isPublicAsset: 'boolean',
      mediaIds: 'string',
      projectId: 'string',
      referenceIds: 'string',
      returnDynamicMeta: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

