// 首页数据 — 由编辑器导出，请勿手动编辑
const HOMEPAGE_DATA = {
    hero: {
    "title": "YY 导航",
    "desc": "",
    "badges": [
        {
            "icon": "🔍",
            "text": "多引擎搜索"
        },
        {
            "icon": "🌤️",
            "text": "实时天气"
        },
        {
            "icon": "📅",
            "text": "智能日历"
        },
        {
            "icon": "⚡",
            "text": "快速导航"
        }
    ]
},
    tools: [
    {
        "id": "image",
        "icon": "🖼️",
        "iconClass": "image",
        "title": "图片工具",
        "desc": "拼图 · 裁剪 · 压缩 · 转换 · 像素调整 · 水印添加",
        "route": "#/image"
    },
    {
        "id": "pdf",
        "icon": "📄",
        "iconClass": "pdf",
        "title": "PDF工具",
        "desc": "转换 · 拆分 · 合并 · 压缩",
        "route": "#/pdf"
    },
    {
        "id": "ppt",
        "icon": "📊",
        "iconClass": "ppt",
        "title": "PPT工具",
        "desc": "拆分 · 转换 · 压缩",
        "route": "#/ppt"
    },
    {
        "id": "stamp",
        "icon": "🔏",
        "iconClass": "stamp",
        "title": "盖章工具",
        "desc": "自定义印章 · 图片/PDF盖章 · 混合模式 · 批量导出",
        "route": "#/stamp"
    },
    {
        "id": "word",
        "icon": "📝",
        "iconClass": "word",
        "title": "Word工具",
        "desc": "图片转Word · Word转图片 · 转PDF ",
        "route": "#/word"
    },
    {
        "id": "doubao",
        "icon": "🎯",
        "iconClass": "doubao",
        "title": "豆包去水印",
        "desc": "自动识别比例 · 裁剪去除水印 · 批量处理 · 无损放大",
        "route": "#/doubao"
    }
],
    changelog: {
    "version": "v12.02.16",
    "date": "2026年12月2日",
    "sections": [
        {
            "icon": "🆕",
            "title": "新增功能",
            "type": "new",
            "items": [
                {
                    "title": "PDF工具支持批量转换",
                    "desc": "PDF转图片支持一次上传多个PDF、按文件分组选页批量转换；Office转PDF支持批量上传Word/Excel逐个转换，结果可单个下载或打包ZIP"
                },
                {
                    "title": "图片转PDF支持批量输出",
                    "desc": "新增输出方式选择：可合并为一个PDF，也可每张图片单独生成PDF并批量下载"
                }
            ]
        }
    ]
}
};
