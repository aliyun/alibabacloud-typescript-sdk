import * as $dara from '@darabonba/typescript';
export declare class DescribeAvailableModelsResponseBodyItemsGpuRequired extends $dara.Model {
    /**
     * @remarks
     * The minimum number of GPU cards.
     *
     * @example
     * 1
     */
    gpuMinCount?: string;
    /**
     * @remarks
     * The GPU card type.
     *
     * @example
     * NVIDIA A10
     */
    gpuModel?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class DescribeAvailableModelsResponseBodyItems extends $dara.Model {
    /**
     * @remarks
     * The registered foundation model.
     *
     * @example
     * qwen3.6-plus
     */
    baseModelName?: string;
    /**
     * @remarks
     * The preview of the full startup command for the default deployment configuration of the model. After selecting the specification and engine, use the corresponding CommandPreview in DescribeModelClassList.
     *
     * @example
     * vllm serve /model/Qwen3-32B --tensor-parallel-size 4 --port 5000
     */
    commandPreview?: string;
    /**
     * @remarks
     * The container startup environment variables of the custom model registration.
     *
     * @example
     * {"HF_HOME":"/cache/hf"}
     */
    containerEnv?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The source image address registered by the customer.
     *
     * @example
     * registry.example.com/customer/model:v1
     */
    customImageSource?: string;
    /**
     * @remarks
     * The registration key of the custom model.
     *
     * @example
     * Qwen3-32B
     */
    customModelName?: string;
    /**
     * @remarks
     * The name of the source OSS bucket.
     *
     * @example
     * model-bucket
     */
    customOssBucketName?: string;
    /**
     * @remarks
     * The path in the source OSS bucket.
     *
     * @example
     * /models
     */
    customOssBucketPath?: string;
    /**
     * @remarks
     * The deployment specification of the custom model registration.
     *
     * @example
     * polardb.gpu.gn8is.4xlarge
     */
    DBInstanceClass?: string;
    /**
     * @remarks
     * The default input range code returned by the model catalog. Do not infer this value.
     *
     * @example
     * 32k
     */
    defaultModelInputRange?: string;
    /**
     * @remarks
     * The direct startup command of the custom model registration.
     *
     * @example
     * python -m vllm.entrypoints.openai.api_server
     */
    directCommand?: string;
    /**
     * @remarks
     * The display name of the model.
     *
     * @example
     * My Qwen3 32B
     */
    displayModelName?: string;
    /**
     * @remarks
     * The last modification time of the registration.
     *
     * @example
     * 2026-09-07 20:57:20
     */
    gmtModified?: string;
    /**
     * @remarks
     * The supported GPU card types.
     */
    gpuRequired?: DescribeAvailableModelsResponseBodyItemsGpuRequired[];
    /**
     * @remarks
     * The image import status. Valid values: Importing, Available, and Failed.
     *
     * @example
     * Available
     */
    imageImportStatus?: string;
    /**
     * @remarks
     * The image address of the model service registered by the customer.
     *
     * @example
     * registry.example.com/customer/model:v1
     */
    imageName?: string;
    /**
     * @remarks
     * The inference engine of the custom model registration.
     *
     * @example
     * vllm
     */
    inferenceEngine?: string;
    /**
     * @remarks
     * The minimum CPU.
     *
     * @example
     * 8
     */
    minimumCpu?: number;
    /**
     * @remarks
     * The minimum memory.
     *
     * @example
     * 16384
     */
    minimumMemory?: number;
    /**
     * @remarks
     * The registration ID of the custom model.
     *
     * @example
     * 1024
     */
    modelId?: number;
    /**
     * @remarks
     * The full list of input range codes returned by the model catalog.
     *
     * @example
     * ["32k","128k"]
     */
    modelInputRanges?: string[];
    /**
     * @remarks
     * The model name.
     *
     * @example
     * Qwen3-32B-GPTQ-Int4
     */
    modelName?: string;
    /**
     * @remarks
     * The startup parameters of the custom model registration.
     *
     * @example
     * {"--max-model-len":"32768"}
     */
    modelParams?: {
        [key: string]: string;
    };
    /**
     * @remarks
     * The model series.
     *
     * @example
     * BERT
     */
    modelSeries?: string;
    /**
     * @remarks
     * The model billing specification, which may differ from the deployed model name.
     *
     * @example
     * qwen3-32b
     */
    modelSpec?: string;
    /**
     * @remarks
     * The model type.
     *
     * @example
     * custom
     */
    modelType?: string;
    /**
     * @remarks
     * The OSS path of the custom model.
     *
     * @example
     * /my-model-bucket/models
     */
    ossPath?: string;
    /**
     * @remarks
     * The ID of the AI cache instance for the PFS source.
     *
     * @example
     * pfs-example
     */
    pfsInstanceId?: string;
    /**
     * @remarks
     * The absolute weight directory for the PFS source.
     *
     * @example
     * /weights/my-qwen
     */
    pfsPath?: string;
    /**
     * @remarks
     * The model name in the public weight directory.
     *
     * @example
     * qwen3.6-plus
     */
    publicWeightId?: string;
    /**
     * @remarks
     * The registered storage region.
     *
     * @example
     * cn-beijing
     */
    regionId?: string;
    /**
     * @remarks
     * The registration version fingerprint of the model-level configuration. Pass this value as is to ExpectedRegistrationVersion when modifying the model-level configuration.
     *
     * @example
     * dd606c9aabc677d318dcd242e17418bd
     */
    registrationVersion?: string;
    /**
     * @remarks
     * The weight source. Valid values: oss, pfs, and public.
     *
     * @example
     * pfs
     */
    source?: string;
    /**
     * @remarks
     * The supported GPU models.
     */
    supportedGpuModels?: string[];
    /**
     * @remarks
     * The model fine-tuning architecture.
     *
     * @example
     * swift
     */
    tuneArch?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
export declare class DescribeAvailableModelsResponseBody extends $dara.Model {
    /**
     * @remarks
     * The database engine.
     *
     * @example
     * polardb_ai
     */
    engine?: string;
    /**
     * @remarks
     * The DPI engine version.
     *
     * @example
     * 3.0
     */
    engineVersion?: string;
    /**
     * @remarks
     * The list of models.
     */
    items?: DescribeAvailableModelsResponseBodyItems[];
    /**
     * @remarks
     * The model type corresponding to the request.
     *
     * @example
     * custom
     */
    modelType?: string;
    /**
     * @remarks
     * The request ID.
     *
     * @example
     * 3AA69096-757C-4647-B36C-29EBC2******
     */
    requestId?: string;
    /**
     * @remarks
     * The model fine-tuning architecture.
     *
     * @example
     * swift
     */
    tuneArch?: string;
    static names(): {
        [key: string]: string;
    };
    static types(): {
        [key: string]: any;
    };
    validate(): void;
    constructor(map?: {
        [key: string]: any;
    });
}
