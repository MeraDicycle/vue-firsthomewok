<template>
    <div>
        <el-container style="height: 500px; border: 1px solid #eee">
            <el-header style="font-size: 40px; background-color: rgb(238, 241, 246)">Quiz后台管理</el-header>

            <el-container>
                <el-aside width="200px">
                    <el-menu :default-openeds="['1']">
                        <el-submenu index="1">
                            <template slot="title"><i class="el-icon-message"></i>系统信息管理</template>
                            <el-menu-item index="1-1">
                                <router-link to="/element">用户管理</router-link>
                            </el-menu-item>
                            <el-menu-item index="1-2">
                                <router-link to="/topic">题目管理</router-link>
                            </el-menu-item>
                        </el-submenu>
                    </el-menu>
                </el-aside>

                <el-main>
                    <el-form :inline="true" :model="topicManagement" class="demo-form-inline">
                        <el-form-item label="题目">
                            <el-input v-model="topicManagement.topic" placeholder="题目关键字"></el-input>
                        </el-form-item>
                        <el-form-item>
                            <el-button type="success" @click="onSubmit">查询题目</el-button>
                        </el-form-item>
                        <el-form-item>
                            <el-button type="success" @click="dialogFormVisible = true">添加题目</el-button>
                        </el-form-item>
                    </el-form>

                    <el-dialog title="添加题目" :visible.sync="dialogFormVisible">
                        <el-form :model="form" label-width="120px">
                            <el-form-item label="问题内容" >
                                <el-input v-model="form.content" autocomplete="off"></el-input>
                            </el-form-item>
                            <el-form-item label="选项A" :label-width="formLabelWidth">
                                <el-input v-model="form.a" autocomplete="off"></el-input>
                            </el-form-item>
                            <el-form-item label="选项B" :label-width="formLabelWidth">
                                <el-input v-model="form.b" autocomplete="off"></el-input>
                            </el-form-item>
                            <el-form-item label="选项C" :label-width="formLabelWidth">
                                <el-input v-model="form.c" autocomplete="off"></el-input>
                            </el-form-item>
                            <el-form-item label="选项D" :label-width="formLabelWidth">
                                <el-input v-model="form.d" autocomplete="off"></el-input>
                            </el-form-item>
                            <el-form-item label="答案" :label-width="formLabelWidth">
                                <el-input v-model="form.answer" autocomplete="off"></el-input>
                            </el-form-item>                                                                                                                                                            
                        </el-form>
                        <div slot="footer" class="dialog-footer">
                            <el-button @click="dialogFormVisible = false">取 消</el-button>
                            <el-button type="primary" @click="dialogFormVisible = false">确 定</el-button>
                        </div>
                    </el-dialog>
                   

                    <el-table :data="tableData" style="width: 100%">
                        <el-table-column prop="id" label="序号" width="120">
                        </el-table-column>
                        <el-table-column prop="topic" label="题目" width="120">
                        </el-table-column>
                        <el-table-column prop="selection" label="选项" width="120">
                        </el-table-column>
                        <el-table-column prop="answer" label="答案" width="120">
                        </el-table-column>

                        <el-table-column fixed="right" label="操作">
                            <template slot-scope="scope">
                                <el-button @click="editButton(scope.$index, scope.row)" type="plain"
                                    size="small">编辑</el-button>
                                <el-button @click="deleteButton(scope.$index, scope.row)" type="danger"
                                    size="small">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <br>

                    <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination>

                </el-main>
            </el-container>
        </el-container>
    </div>
</template>

<script>
export default {
    data() {
        return {
            tableData: [{
                id: '001',
                topic: '法国首都...',
                selection: '巴黎，图尔,巴黎，图尔',
                answer: '巴黎'
            }, {
                id: '002',
                topic: '法国首都222',
                selection: '巴黎，图尔,巴黎，图尔',
                answer: '巴黎'
            }, {
                id: '003',
                topic: '法国首都333',
                selection: '巴黎，图尔',
                answer: '巴黎'
            }
            ],
            dialogFormVisible: false,

            form: {
                name: '',
                region: '',
                date1: '',
                date2: '',
                delivery: false,
                type: [],
                resource: '',
                desc: ''
            },

            topicManagement: {
                topic: ""
            }
        }
    },
    methods: {
        onSubmit() {
            alert("查询题目");
        },
        deleteButton() {
            alert("delete");
        },
        editButton() {
            alert("edit");
        }
    }

};
</script>

<style></style>