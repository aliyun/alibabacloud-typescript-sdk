// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeFileTitleRequest extends $dara.Model {
  /**
   * @remarks
   * The database cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp19aaaaaa****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The file ID. Specify either FileId or FileLocation. You cannot specify both or neither. When you perform operations based on file search results, pass the matched_file_id value.
   * 
   * @example
   * 123
   */
  fileId?: string;
  /**
   * @remarks
   * The address of the knowledge base document. Specify either FileLocation or FileId. You cannot specify both or neither.
   * 
   * @example
   * oss://bucket/doc.pdf
   */
  fileLocation?: string;
  /**
   * @remarks
   * The file title. This parameter is required. Pass a string to set a custom title. The case of the input is preserved when saved. Pass JSON null to clear the custom title and restore the URL-decoded file name of the record. The title must be 1 to 255 characters in length after leading and trailing spaces are removed. Control characters and line breaks are not allowed. The file name extension can be omitted. If provided, it must match the original file name extension, ignoring case. Version numbers such as V2.0 are not considered file name extensions.
   * 
   * This parameter is required.
   * 
   * @example
   * Legend game delivery details
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      fileId: 'FileId',
      fileLocation: 'FileLocation',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      fileId: 'string',
      fileLocation: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

