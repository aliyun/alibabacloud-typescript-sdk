// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateContextDatabaseSyncJobRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotence token.
   * 
   * @example
   * sync-connection-20260923-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The task-level custom metadata mapping, which is an optional JSON object. The key is the metadata field name of the written document, and the value is {"from": "<source field>"}, which indicates that the metadata field takes the corresponding attribute of the source document. Constants or arrays are not supported. Currently supported source fields: source.title (title), source.origin (source platform), source.sourceCreatedAt (source creation time), and source.sourceUpdatedAt (source update time). The actual available fields are subject to the source plugin. A maximum of 32 keys are allowed, and the key length cannot exceed 64 characters. System reserved keys (source_type, content_hash, snapshot_id, toc_path, and source_url) cannot be used. The custom mapping takes effect after it is merged with the default source mapping. For the same key, the custom mapping prevails. You can view the final effective complete mapping through the MetadataMapping returned by the query API operation. If it is invalid, InvalidParameter is returned.
   * 
   * @example
   * {"Document title":{"from":"source.title"}}
   */
  customMetadataMapping?: { [key: string]: any };
  /**
   * @remarks
   * Specifies whether the task is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The filter conditions.
   * 
   * @example
   * {"include":["/R&D documents/**"],"exclude":["/Archived documents/**"],"excludedDocumentIds":[],"sizeLimit":2147483648,"typeAllowlist":["docx","pdf"]}
   */
  filters?: { [key: string]: any };
  /**
   * @remarks
   * The task configuration, which is an optional JSON object. Currently, only the nodeSync (source directory node synchronization) field is supported. The structure is {"nodeSync": {"structureMode": ..., "structureConflict": ..., "sourceDeletion": ...}}. All three sub-fields are optional and take default values when omitted. structureMode: the directory structure mode. flat (default) does not retain the source directory hierarchy, and documents are directly written to the destination knowledge base. source-tree creates a folder hierarchy in the destination knowledge base according to the source directory structure and attaches documents, which requires source plugin support. structureConflict: the structure conflict policy on the destination side, which takes effect only under source-tree. preserve-user (default) retains the node names or locations modified by users on the destination side and does not overwrite them with source values. source-wins overwrites the names and locations on the destination side based on the source. sourceDeletion: the source deletion policy. keep (default) retains the content on the destination side after the source node is deleted. delete-confirmed synchronously deletes the corresponding content on the destination side after confirming that the source node is deleted, which requires source plugin support. If the structure is invalid, contains fields other than nodeSync, the value is not within the valid range, or the source plugin does not support the selected mode, InvalidParameter is returned.
   * 
   * @example
   * {"nodeSync":{"structureMode":"source-tree","structureConflict":"preserve-user","sourceDeletion":"keep"}}
   */
  jobConfig?: { [key: string]: any };
  /**
   * @remarks
   * The task ID, which is a system-generated UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  jobId?: string;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * R&D team document import
   */
  name?: string;
  /**
   * @remarks
   * The target knowledge base ID.
   * 
   * @example
   * id-001
   */
  targetKnowledgeBaseId?: string;
  /**
   * @remarks
   * The target knowledge base name.
   * 
   * @example
   * Sample name
   */
  targetKnowledgeBaseName?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-as1llqmkol****
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      customMetadataMapping: 'CustomMetadataMapping',
      enabled: 'Enabled',
      filters: 'Filters',
      jobConfig: 'JobConfig',
      jobId: 'JobId',
      name: 'Name',
      targetKnowledgeBaseId: 'TargetKnowledgeBaseId',
      targetKnowledgeBaseName: 'TargetKnowledgeBaseName',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      customMetadataMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      enabled: 'boolean',
      filters: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      jobConfig: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      jobId: 'string',
      name: 'string',
      targetKnowledgeBaseId: 'string',
      targetKnowledgeBaseName: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.customMetadataMapping) {
      $dara.Model.validateMap(this.customMetadataMapping);
    }
    if(this.filters) {
      $dara.Model.validateMap(this.filters);
    }
    if(this.jobConfig) {
      $dara.Model.validateMap(this.jobConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

