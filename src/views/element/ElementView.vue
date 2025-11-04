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
          <el-form :inline="true" :model="userName" class="demo-form-inline">
            <el-form-item label="用户名">
              <el-input v-model="userName.user" placeholder="用户名"></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="onSearchUser">查询用户</el-button>
            </el-form-item>

            <el-form-item>
              <el-button type="success" @click="dialogFormVisible = true">添加用户</el-button>
            </el-form-item>
          </el-form>   

          <el-dialog title="添加用户" :visible.sync="dialogFormVisible">
            <el-form :model="form" label-width="120px">
                <!-- <el-form-item label="日期" >
                    <el-input v-model="form.data" autocomplete="off"></el-input>
                </el-form-item> -->
                <el-form-item label="用户名" :label-width="formLabelWidth">
                    <el-input v-model="form.user" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="密码" :label-width="formLabelWidth">
                    <el-input v-model="form.password" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="确认密码" :label-width="formLabelWidth">
                    <el-input v-model="form.password2" autocomplete="off"></el-input>
                </el-form-item>                                                                                                                                                           
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="dialogFormVisible = false">确 定</el-button>
            </div>
          </el-dialog>
          
          <el-table
              :data="tableData"
              style="width: 100%">
              <el-table-column
                label="日期"
                width="180">
                <template slot-scope="scope">
                  <i class="el-icon-time"></i>
                  <span style="margin-left: 10px">{{ scope.row.date }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="姓名"
                width="180">
                <template slot-scope="scope">
                  <div slot="reference" class="name-wrapper">
                    <el-tag size="medium">{{ scope.row.name }}</el-tag>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="密码" width="180">
                <template slot-scope="scope">
                  <span style="margin-left: 10px">{{ scope.row.password }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作">
                <template slot-scope="scope">
                  <el-button
                    size="mini"
                    @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
                  <el-button
                    size="mini"
                    type="danger"
                    @click="handleDelete(scope.$index, scope.row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>   
            
            <br>

            <el-pagination
              background
              layout="prev, pager, next"
              :total="1000">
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
          date: '2016-05-02',
          name: '王小虎',
          password: '123456'
          
        }, {
          date: '2016-05-04',
          name: '王小虎',
          password: '123456'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          password: '123456'
        }, {
          date: '2016-05-03',
          name: '王小虎',
          password: '123456'
        }],
      userName: {
        name:""
      },
      form:{
      },
      dialogFormVisible: false
    }
  },
  methods: {
    onsubmit(){
      alert("用户名");
    },
    onSearchUser() {
      alert("查询用户");
    },

    handleEdit(index, row) {
      console.log(index, row);
      alert("edit");
    },
    handleDelete(index, row) {
      console.log(index, row);
      alert("delete");
    }
  }

};
</script>

<style>
</style>