// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMediaRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the validity period, in seconds, of the file URL that requires authentication for access.
   * 
   * @example
   * 3600
   */
  authTimeout?: number;
  /**
   * @remarks
   * The business configuration, which is a JSON string.
   * 
   * @example
   * {"UrlType":"raw"}
   */
  bizConfig?: string;
  /**
   * @remarks
   * This parameter is currently unavailable.
   * 
   * @example
   * https://example-bucket.oss-cn-shanghai.aliyuncs.com/example.mp4
   */
  inputURL?: string;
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
   * The media asset ID. If specified, the system queries based on this ID and verifies whether it is a valid MediaId.
   * 
   * @example
   * ****20b48fb04483915d4f2cd8ac****
   */
  mediaId?: string;
  /**
   * @remarks
   * The project ID, used to filter media assets under a specified project. If both this parameter and ProductionId in BizConfig are specified, ProjectId takes precedence.
   * 
   * @example
   * pd_123456
   */
  projectId?: string;
  /**
   * @remarks
   * The custom unique identifier.
   * 
   * @example
   * md435****36754
   */
  referenceId?: string;
  static names(): { [key: string]: string } {
    return {
      authTimeout: 'AuthTimeout',
      bizConfig: 'BizConfig',
      inputURL: 'InputURL',
      isPublicAsset: 'IsPublicAsset',
      mediaId: 'MediaId',
      projectId: 'ProjectId',
      referenceId: 'ReferenceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authTimeout: 'number',
      bizConfig: 'string',
      inputURL: 'string',
      isPublicAsset: 'boolean',
      mediaId: 'string',
      projectId: 'string',
      referenceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

