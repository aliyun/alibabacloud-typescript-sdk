// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendFileRequest extends $dara.Model {
  /**
   * @remarks
   * The file content. The size of the file content cannot exceed 32 KB after Base64 encoding.
   * - If the ContentType parameter is set to PlainText, this field contains plain text.
   * - If the ContentType parameter is set to Base64, this field contains Base64-encoded text.
   * 
   * This parameter is required.
   * 
   * @example
   * #!/bin/bash echo "Current User is :" echo $(ps | grep "$$" | awk \"{print $2}\") -------- oss://bucketName/objectName
   */
  content?: string;
  /**
   * @remarks
   * The content type of the file. Valid values:
   * - PlainText: plain text.
   * - Base64: Base64-encoded text.
   * Default value: PlainText.
   * 
   * @example
   * PlainText
   */
  contentType?: string;
  /**
   * @remarks
   * The description. The description supports all character sets and can be up to 512 characters in length.
   * 
   * @example
   * This is a test file.
   */
  description?: string;
  /**
   * @remarks
   * The file group. This parameter takes effect only on Linux instances. Default value: root. The value can be up to 64 characters in length.
   * Note
   * When you use a different group, make sure that the group exists on the instance.
   * 
   * @example
   * test
   */
  fileGroup?: string;
  /**
   * @remarks
   * The file permissions. This parameter takes effect only on Linux instances. The setting method is the same as that of the chmod command.
   * Default value: 0644, which indicates that the owner has read and write permissions, and the group and others have read-only permissions.
   * 
   * @example
   * 0644
   */
  fileMode?: string;
  /**
   * @remarks
   * The file owner. This parameter takes effect only on Linux instances. Default value: root.
   * 
   * @example
   * root
   */
  fileOwner?: string;
  /**
   * @remarks
   * The file name. The name supports all character sets and can be up to 255 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * file.txt
   */
  name?: string;
  /**
   * @remarks
   * The list of node IDs. The node IDs must belong to created Lingjun nodes. You can call the ListClusterNodes or ListFreeNodes operation to query the node IDs.
   * 
   * This parameter is required.
   */
  nodeIdList?: string[];
  /**
   * @remarks
   * Specifies whether to overwrite the file if a file with the same name already exists in the target directory. Valid values:
   * - true: Overwrites the file.
   * - false: Does not overwrite the file.
   * Default value: false.
   * 
   * @example
   * True
   */
  overwrite?: boolean;
  /**
   * @remarks
   * The target folder on the Lingjun nodes to which the file is delivered. If the folder does not exist, automatic creation is performed.
   * 
   * This parameter is required.
   * 
   * @example
   * /home
   */
  targetDir?: string;
  /**
   * @remarks
   * The timeout period for delivering the file. Unit: seconds.
   * - A timeout occurs if the file cannot be delivered due to process issues, missing modules, or a missing Cloud Assistant Agent.
   * - If the specified timeout period is less than 10 seconds, the system automatically sets it to 10 seconds to ensure successful delivery.
   * Default value: 60.
   * 
   * @example
   * 600
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentType: 'ContentType',
      description: 'Description',
      fileGroup: 'FileGroup',
      fileMode: 'FileMode',
      fileOwner: 'FileOwner',
      name: 'Name',
      nodeIdList: 'NodeIdList',
      overwrite: 'Overwrite',
      targetDir: 'TargetDir',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentType: 'string',
      description: 'string',
      fileGroup: 'string',
      fileMode: 'string',
      fileOwner: 'string',
      name: 'string',
      nodeIdList: { 'type': 'array', 'itemType': 'string' },
      overwrite: 'boolean',
      targetDir: 'string',
      timeout: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.nodeIdList)) {
      $dara.Model.validateArray(this.nodeIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

