import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.box-decoration-break'] }, browserslist: 'chrome 129' }],
  reject: [
    {
      code: stripIndent`
        #id {
          box-decoration-break: clone(1px);
        }
      `,
      column: 25,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.box-decoration-break.clone',
        '"clone()" function specified as box-decoration-break',
        'Chrome 129',
        'This value was only supported with the -webkit- prefix.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break',
      ),
    },
  ],
});
