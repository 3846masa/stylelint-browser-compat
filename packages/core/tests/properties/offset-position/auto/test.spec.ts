import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.offset-position'] }, browserslist: 'chrome 115' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-position: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.offset-position.auto',
        '"auto()" function specified as offset-position',
        'Chrome 115',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position',
      ),
    },
  ],
});
