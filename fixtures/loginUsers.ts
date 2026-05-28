export const loginUsers = {
  valid:           { username: 'standard_user',         password: 'secret_sauce'    },
  lockedOut:       { username: 'locked_out_user',       password: 'secret_sauce'    },
  wrongPassword:   { username: 'standard_user',         password: 'wrong_password'  },
  wrongUser:       { username: 'wrong_user',            password: 'secret_sauce'    },
  emptyUsername:   { username: '',                      password: 'secret_sauce'    },
  emptyPassword:   { username: 'standard_user',         password: ''               },
  performanceGlitch: { username: 'performance_glitch_user', password: 'secret_sauce' },
  sqlInjection:    { username: "' OR '1'='1",           password: "' OR '1'='1"    },
};
