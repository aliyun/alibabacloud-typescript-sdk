// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKgWorkspaceRequestCreateCommandRefEmbeddingLlm extends $dara.Model {
  /**
   * @remarks
   * The vector dimensions of the embedding model.
   * 
   * This parameter is required.
   * 
   * @example
   * 1024
   */
  dimensions?: number;
  /**
   * @remarks
   * The ID of the model.
   * 
   * This parameter is required.
   * 
   * @example
   * 2001
   */
  modelId?: number;
  /**
   * @remarks
   * The ID of the provider.
   * 
   * This parameter is required.
   * 
   * @example
   * 1001
   */
  providerId?: number;
  static names(): { [key: string]: string } {
    return {
      dimensions: 'Dimensions',
      modelId: 'ModelId',
      providerId: 'ProviderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimensions: 'number',
      modelId: 'number',
      providerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKgWorkspaceRequestCreateCommand extends $dara.Model {
  /**
   * @remarks
   * The database name of the referenced graph engine data source.
   * 
   * This parameter is required.
   * 
   * @example
   * neo4j
   */
  dbName?: string;
  /**
   * @remarks
   * The description of the knowledge graph workspace.
   * 
   * @example
   * Enterprise business relationship knowledge graph workspace
   */
  description?: string;
  /**
   * @remarks
   * The ID of the referenced graph engine data source.
   * 
   * This parameter is required.
   * 
   * @example
   * 7011001
   */
  dsId?: string;
  /**
   * @remarks
   * The type of the referenced graph engine data source. Valid values: NEO4J and LINDORM.
   * 
   * This parameter is required.
   * 
   * @example
   * NEO4J
   */
  dsType?: string;
  /**
   * @remarks
   * The name of the knowledge graph workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * Enterprise knowledge graph
   */
  name?: string;
  /**
   * @remarks
   * The referenced embedding model. If this parameter is not specified, no embedding model is configured for the workspace.
   * 
   * This parameter is required.
   */
  refEmbeddingLlm?: CreateKgWorkspaceRequestCreateCommandRefEmbeddingLlm;
  static names(): { [key: string]: string } {
    return {
      dbName: 'DbName',
      description: 'Description',
      dsId: 'DsId',
      dsType: 'DsType',
      name: 'Name',
      refEmbeddingLlm: 'RefEmbeddingLlm',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbName: 'string',
      description: 'string',
      dsId: 'string',
      dsType: 'string',
      name: 'string',
      refEmbeddingLlm: CreateKgWorkspaceRequestCreateCommandRefEmbeddingLlm,
    };
  }

  validate() {
    if(this.refEmbeddingLlm && typeof (this.refEmbeddingLlm as any).validate === 'function') {
      (this.refEmbeddingLlm as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKgWorkspaceRequest extends $dara.Model {
  /**
   * @remarks
   * The request to create a knowledge graph workspace.
   * 
   * This parameter is required.
   */
  createCommand?: CreateKgWorkspaceRequestCreateCommand;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      createCommand: 'CreateCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createCommand: CreateKgWorkspaceRequestCreateCommand,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.createCommand && typeof (this.createCommand as any).validate === 'function') {
      (this.createCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

