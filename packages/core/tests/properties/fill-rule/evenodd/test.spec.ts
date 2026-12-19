import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.fill-rule'] }, browserslist: 'firefox 2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          fill-rule: evenodd(1px);
        }
      `,
      column: 14,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.fill-rule.evenodd',
        '"evenodd()" function specified as fill-rule',
        'Firefox 2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill-rule',
      ),
    },
  ],
});
